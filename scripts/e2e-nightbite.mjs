// E2E: list → reserve → code → collect, driven against the real dev server.
// Uses labeled demo data (ids prefixed "demo-"). Exits non-zero on any failure.
import { spawn } from "node:child_process";
import { createClient } from "@libsql/client";
import path from "node:path";

const PORT = 3211;
const BASE = `http://localhost:${PORT}`;
const DB_PATH = path.join(process.cwd(), "nightbite.db");
const client = createClient({ url: `file:${DB_PATH}` });

let pass = 0, fail = 0;
const check = (name, cond, extra = "") => {
  if (cond) { pass++; console.log(`  ✓ ${name}`); }
  else { fail++; console.log(`  ✗ ${name} ${extra}`); }
};

async function freePort(port) {
  if (process.platform !== "win32") return;
  const { execFileSync } = await import("node:child_process");
  const killPids = async () => {
    try {
      const output = execFileSync("netstat", ["-ano", "-p", "tcp"], { encoding: "utf8" });
      const pids = new Set();
      for (const line of output.split("\n")) {
        if (!/LISTENING\s+\d+$/.test(line)) continue;
        if (!line.includes(`:${port}`)) continue;
        const pid = line.trim().split(/\s+/).pop();
        if (/^\d+$/.test(pid) && pid !== String(process.pid)) pids.add(pid);
      }
      for (const pid of pids) {
        try { execFileSync("taskkill", ["/PID", pid, "/F"], { stdio: "ignore" }); } catch { }
      }
      return pids.size;
    } catch { return 0; }
  };
  let n = await killPids();
  for (let i = 0; i < 10 && n > 0; i++) { await new Promise((r) => setTimeout(r, 300)); n = await killPids(); }
}

async function waitReady(url, tries = 60) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url);
      if (r.ok) return true;
    } catch { }
    await new Promise((r) => setTimeout(r, 500));
  }
  return false;
}

let dev;
function cleanup() {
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

  spawn("node", ["scripts/seed-db.mjs"], { stdio: "inherit", shell: process.platform === "win32" }).on("close", () => {});
  await new Promise((r) => setTimeout(r, 1200));

  const trayRes = await fetch(`${BASE}/api/trays`);
  const trayData = await trayRes.json();
  check("GET /api/trays returns 200/ok", trayRes.ok && trayData.success);
  const items = trayData.items || [];
  check("trays list includes sample bakery item", items.length >= 1, `got ${items.length}`);
  const publicKeys = items.length ? Object.keys(items[0]) : [];
  check("public tray item has no phone field", !publicKeys.some((k) => /phone/i.test(k)), publicKeys.join(","));

  const cookieRes = await fetch(`${BASE}/api/bakery/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: "demo-bakery-1", password: "demo-bakery-1" }),
  });
  const loginData = await cookieRes.json();
  check("bakery login succeeds", cookieRes.ok && loginData.success);
  const cookies = cookieRes.headers.getSetCookie().join("; ");
  check("session cookie issued", /nightbite_bakery=/.test(cookies));
  check("cookie flags httpOnly", /HttpOnly/i.test(cookies));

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

    const delRes = await fetch(`${BASE}/api/reservations/${code}`, { method: "DELETE" });
    check("DELETE cancels reservation", delRes.ok);
    const afterDel = await (await fetch(`${BASE}/api/reservations/${code}`)).json();
    check("status becomes cancelled", afterDel.reservation?.status === "cancelled");

    const afterQty = await client.execute({ sql: "SELECT quantity FROM items WHERE id=?", args: [itemId] });
    check("stock refunded on cancel", afterQty.rows[0]?.quantity === 1);
  }

  console.log(`\n${pass} passed, ${fail} failed.`);
  process.exit(fail ? 1 : 0);
}

main().catch((e) => { console.error("E2E crashed:", e); process.exit(1); });
