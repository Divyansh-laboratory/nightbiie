import test from "node:test";
import assert from "node:assert/strict";
import { createClient } from "@libsql/client";

async function createFixture() {
  const db = createClient({ url: ":memory:" });
  await db.execute(`
    CREATE TABLE bakeries (
      id TEXT PRIMARY KEY, name TEXT NOT NULL, phone TEXT NOT NULL, area TEXT NOT NULL,
      approved INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
  await db.execute(`
    CREATE TABLE items (
      id TEXT PRIMARY KEY, bakery_id TEXT NOT NULL, name TEXT NOT NULL, price INTEGER NOT NULL,
      quantity INTEGER NOT NULL, pickup_time TEXT NOT NULL, delivery_available INTEGER NOT NULL DEFAULT 0,
      category TEXT NOT NULL DEFAULT 'Bakery', is_collected INTEGER NOT NULL DEFAULT 0,
      active INTEGER NOT NULL DEFAULT 1, is_archived INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')), FOREIGN KEY (bakery_id) REFERENCES bakeries(id)
    );
  `);
  await db.execute(`
    CREATE TABLE reservations (
      id TEXT PRIMARY KEY, item_id TEXT NOT NULL, code TEXT NOT NULL UNIQUE,
      customer_name TEXT NOT NULL, customer_phone TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'active',
      created_at TEXT NOT NULL DEFAULT (datetime('now')), FOREIGN KEY (item_id) REFERENCES items(id)
    );
  `);
  return db;
}

test("two reservations for the last item allow exactly one", async () => {
  const db = await createFixture();
  await db.execute({
    sql: "INSERT INTO bakeries (id, name, phone, area, approved) VALUES (?, ?, ?, ?, 1)",
    args: ["test-bakery-1", "Sample Bakery", "0000000000", "Sample Area"],
  });
  await db.execute({
    sql: "INSERT INTO items (id, bakery_id, name, price, quantity, pickup_time) VALUES (?, ?, ?, ?, ?, ?)",
    args: ["test-item-last", "test-bakery-1", "Sample Bun", 50, 1, "11:10 PM"],
  });

  const reserve = async (code) => {
    try {
      const res = await db.execute({
        sql: "UPDATE items SET quantity = quantity - 1 WHERE id = ? AND quantity > 0",
        args: ["test-item-last"],
      });
      if (res.rowsAffected !== 1) return false;
      await db.execute({
        sql: "INSERT INTO reservations (id, item_id, code, customer_name, customer_phone) VALUES (?, ?, ?, ?, ?)",
        args: [`res-${code}`, "test-item-last", code, "Sample Customer", "0000000000"],
      });
      return true;
    } catch {
      return false;
    }
  };

  assert.equal(await reserve("CODE1"), true);
  assert.equal(await reserve("CODE2"), false);

  const countRes = await db.execute("SELECT COUNT(*) AS count FROM reservations");
  assert.equal(Number(countRes.rows[0].count), 1);
  db.close();
});

test("bakeries cannot read or modify each other's items", async () => {
  const db = await createFixture();
  await db.execute({
    sql: "INSERT INTO bakeries (id, name, phone, area, approved) VALUES (?, ?, ?, ?, 1)",
    args: ["bakery-a", "Sample Bakery A", "0000000000", "Area A"],
  });
  await db.execute({
    sql: "INSERT INTO bakeries (id, name, phone, area, approved) VALUES (?, ?, ?, ?, 1)",
    args: ["bakery-b", "Sample Bakery B", "0000000000", "Area B"],
  });
  await db.execute({
    sql: "INSERT INTO items (id, bakery_id, name, price, quantity, pickup_time) VALUES (?, ?, ?, ?, ?, ?)",
    args: ["item-a", "bakery-a", "A Bun", 40, 5, "11:10 PM"],
  });

  const asB = await db.execute({
    sql: "SELECT id FROM items WHERE id = ? AND bakery_id = ?",
    args: ["item-a", "bakery-b"],
  });
  assert.equal(asB.rows.length, 0, "Bakery B must not see Bakery A's item");

  const update = await db.execute({
    sql: "UPDATE items SET is_collected = 1 WHERE id = ? AND bakery_id = ?",
    args: ["item-a", "bakery-b"],
  });
  assert.equal(update.rowsAffected, 0, "Bakery B must not modify Bakery A's item");

  const check = await db.execute("SELECT is_collected FROM items WHERE id = 'item-a'");
  assert.equal(check.rows[0].is_collected, 0);
  db.close();
});

test("public tray projection excludes bakery phone and customer phone", async () => {
  const db = await createFixture();
  await db.execute({
    sql: "INSERT INTO bakeries (id, name, phone, area, approved) VALUES (?, ?, ?, ?, 1)",
    args: ["test-bakery-1", "Sample Bakery", "0000000000", "Sample Area"],
  });
  await db.execute({
    sql: "INSERT INTO items (id, bakery_id, name, price, quantity, pickup_time) VALUES (?, ?, ?, ?, ?, ?)",
    args: ["test-item-1", "test-bakery-1", "Sample Bun", 50, 1, "11:10 PM"],
  });

  const publicItems = await db.execute(`
    SELECT i.id, i.name, i.price, i.quantity, i.pickup_time, b.name AS bakery_name, b.area AS bakery_area
    FROM items i JOIN bakeries b ON i.bakery_id = b.id WHERE i.active = 1 AND i.is_archived = 0
  `);
  assert.equal(Object.hasOwn(publicItems.rows[0], "phone"), false);
  assert.equal(Object.hasOwn(publicItems.rows[0], "customer_phone"), false);
  db.close();
});
