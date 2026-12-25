// E2E: list → reserve → code → collect, driven against the real dev server.
// Uses labeled demo data (ids prefixed "demo-"). Exits non-zero on any failure.
import { spawn } from "node:child_process";
import Database from "better-sqlite3";
import path from "node:path";

const PORT = 3211;
const BASE = `http://localhost:${PORT}`;
const DB_PATH = path.join(process.cwd(), "nightbite.db");

let pass = 0, fail = 0;
const check = (name, cond, extra = "") => {
  if (cond) { pass++; console.log(`  ✓ ${name}`); }
  else { fail++; console.log(`  ✗ ${name} ${extra}`); }
};

// A previous run can leave an orphan holding the port; the new dev server would
// then fail to bind and hang on the readiness wait. On Windows, kill it.
async function freePort(port) {
  if (process.platform !== "win32") return;
  const { execFileSync } = await import("node:child_process");
  const killPids = async () => {
    const output = execFileSync("netstat", ["-ano", "-p", "tcp"], { encoding: "utf8" });
    const pids = new Set();
    for (const line of output.split("\n")) {
      // Only the LISTENING row on the target port; ignore ESTABLISHED/TIME_WAIT peers.
      if (!/LISTENING\s+\d+$/.test(line)) continue;
      if (!line.includes(`:${port}`)) continue;
      const pid = line.trim().split(/\s+/).pop();
      if (/^\d+$/.test(pid) && pid !== String(process.pid)) pids.add(pid);
    }
    for (const pid of pids) {
      try { execFileSync("taskkill", ["//PID", pid, "//F"], { stdio: "ignore" }); } catch { /* already gone */ }
    }
    return pids.size;
  };
  let n = await killPids();
  for (let i = 0; i < 10 && n > 0; i++) { await new Promise((r) => setTimeout(r, 300)); n = await killPids(); }
}

async function waitReady(url, tries = 60) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url);
      if (r.ok) return true;
    } catch { /* not up yet */ }
    await new Promise((r) => setTimeout(r, 500));
  }
  return false;
}

let dev;
function cleanup() {
  // Best-effort kill of the dev server we started (and any children it spawned).
  if (!dev) return;
  dev.kill();
}
process.on("exit", cleanup);
process.on("SIGINT", cleanup);
process.on("SIGTERM", cleanup);

async function main() {
  console.log("Booting dev server...");
  await freePort(PORT);
  dev = spawn("npx", ["next", "dev", "-p", String(PORT)], {
    stdio: ["ignore", "pipe", "pipe"],
    shell: process.platform === "win32",
  });
  dev.stderr.on("data", (d) => process.stderr.write(d));

  if (!(await waitReady(`${BASE}/trays`))) {
    console.error("Dev server did not become ready.");
    cleanup();
    process.exit(1);
  }
  console.log("Dev server up.\n");

  // Seed directly into the same DB (running the seed script)
  spawn("node", ["scripts/seed-db.mjs"], { stdio: "inherit", shell: process.platform === "win32" }).on("close", () => {});
  await new Promise((r) => setTimeout(r, 1200));

  // 1. List trays: must include demo items, no phone

  // 1. List trays: must include demo items, no phone
  const trayRes = await fetch(`${BASE}/api/trays`);
  const trayData = await trayRes.json();
  check("GET /api/trays returns 200/ok", trayRes.ok && trayData.success);
  const items = trayData.items || [];
  check("trays list includes sample bakery item", items.length >= 1, `got ${items.length}`);
  const publicKeys = items.length ? Object.keys(items[0]) : [];
  check("public tray item has no phone field", !publicKeys.some((k) => /phone/i.test(k)), publicKeys.join(","));

  // 2. Bakery login with cookie
  const cookieRes = await fetch(`${BASE}/api/bakery/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: "demo-bakery-1", password: "demo-bakery-1" }),
  });
  const loginData = await cookieRes.json();
  check("bakery login succeeds", cookieRes.ok && loginData.success);
  const setCookie = cookieRes.headers.getSetCookie().join(";");
  check("session cookie issued", /nightbite_bakery=/.test(setCookie));
  const cookies = cookieRes.headers.getSetCookie().map((c) => c.split(";")[0]).join("; ");
  check("cookie flags httpOnly", /HttpOnly/i.test(cookieRes.headers.getSetCookie().join(";")));

  // 3. Create an item with quantity 1 (then reserve the last one).
  // Unique name per run so leftover items from earlier runs can never affect the
  // concurrency assertion.
  const runTag = new Date().toISOString().replace(/\D/g, "").slice(0, 14);
  const itemName = `E2E Last Bun ${runTag}`;
  const mk = async (name, qty) => {
    const res = await fetch(`${BASE}/api/bakery/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: cookies },
      body: JSON.stringify({ name, price: 50, quantity: qty, pickup_time: "11:10 PM" }),
    });
    return { ok: res.ok, data: await res.json() };
  };
  const created = await mk(itemName, 1);
  check("bakery can create item (authenticated)", created.ok, JSON.stringify(created.data));
  const itemId = created.data?.item?.id;
  check("item id returned", !!itemId);

  // 4. Reserve the last item twice concurrently -> exactly one succeeds
  const reserve = () => fetch(`${BASE}/api/reservations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ item_id: itemId, name: "E2E Customer", phone: "0000000000" }),
  });
  const [r1, r2] = await Promise.all([reserve(), reserve()]);
  const j1 = await r1.json();
  const j2 = await r2.json();
  const successCount = [j1.success, j2.success].filter(Boolean).length;
  check("exactly one concurrent reservation succeeds", successCount === 1, JSON.stringify([j1, j2]));

  const success = j1.success ? j1 : j2;
  if (success.reservation) {
    const code = success.reservation.code;
    const getRes = await fetch(`${BASE}/api/reservations/${code}`);
    const getData = await getRes.json();
    check("GET /api/reservations/[code] returns status", getRes.ok && getData.reservation && getData.reservation.status === "active");
    check("status shows item + price", !!getData.reservation.itemName && typeof getData.reservation.price === "number");

    // 6. Cancel -> status cancelled, quantity refunded
    const delRes = await fetch(`${BASE}/api/reservations/${code}`, { method: "DELETE" });
    check("DELETE cancels reservation", delRes.ok);
    const afterDel = await (await fetch(`${BASE}/api/reservations/${code}`)).json();
    check("status becomes cancelled", afterDel.reservation?.status === "cancelled");
    const afterQty = dbQuery(`SELECT quantity FROM items WHERE id='${itemId}'`);
    check("stock refunded on cancel", afterQty?.quantity === 1);
  }

  console.log(`\n${pass} passed, ${fail} failed.`);
  process.exit(fail ? 1 : 0);
}

function dbQuery(sql) {
  const db = new Database(DB_PATH, { readonly: true });
  const row = db.prepare(sql).get();
  db.close();
  return row;
}

main().catch((e) => { console.error("E2E crashed:", e); process.exit(1); });
