import test from "node:test"
import assert from "node:assert/strict"
import Database from "better-sqlite3"

function createFixture() {
  const db = new Database(":memory:")
  db.exec(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE bakeries (
      id TEXT PRIMARY KEY, name TEXT NOT NULL, phone TEXT NOT NULL, area TEXT NOT NULL,
      approved INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE items (
      id TEXT PRIMARY KEY, bakery_id TEXT NOT NULL, name TEXT NOT NULL, price INTEGER NOT NULL,
      quantity INTEGER NOT NULL, pickup_time TEXT NOT NULL, delivery_available INTEGER NOT NULL DEFAULT 0,
      category TEXT NOT NULL DEFAULT 'Bakery', is_collected INTEGER NOT NULL DEFAULT 0,
      active INTEGER NOT NULL DEFAULT 1, is_archived INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')), FOREIGN KEY (bakery_id) REFERENCES bakeries(id)
    );
    CREATE TABLE reservations (
      id TEXT PRIMARY KEY, item_id TEXT NOT NULL, code TEXT NOT NULL UNIQUE,
      customer_name TEXT NOT NULL, customer_phone TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'active',
      created_at TEXT NOT NULL DEFAULT (datetime('now')), FOREIGN KEY (item_id) REFERENCES items(id)
    );
  `)
  return db
}

test("two reservations for the last item allow exactly one", () => {
  const db = createFixture()
  db.prepare("INSERT INTO bakeries (id, name, phone, area, approved) VALUES (?, ?, ?, ?, 1)").run("test-bakery-1", "Sample Bakery", "0000000000", "Sample Area")
  db.prepare("INSERT INTO items (id, bakery_id, name, price, quantity, pickup_time) VALUES (?, ?, ?, ?, ?, ?)").run("test-item-last", "test-bakery-1", "Sample Bun", 50, 1, "11:10 PM")

  const reserve = (code) => db.transaction(() => {
    const result = db.prepare("UPDATE items SET quantity = quantity - 1 WHERE id = ? AND quantity > 0").run("test-item-last")
    if (result.changes !== 1) return false
    db.prepare("INSERT INTO reservations (id, item_id, code, customer_name, customer_phone) VALUES (?, ?, ?, ?, ?)").run(`res-${code}`, "test-item-last", code, "Sample Customer", "0000000000")
    return true
  })()

  assert.equal(reserve("CODE1"), true)
  assert.equal(reserve("CODE2"), false)
  assert.equal(db.prepare("SELECT COUNT(*) AS count FROM reservations").get().count, 1)
  db.close()
})

test("bakeries cannot read or modify each other's items", () => {
  const db = createFixture()
  db.prepare("INSERT INTO bakeries (id, name, phone, area, approved) VALUES (?, ?, ?, ?, 1)")
    .run("bakery-a", "Sample Bakery A", "0000000000", "Area A")
  db.prepare("INSERT INTO bakeries (id, name, phone, area, approved) VALUES (?, ?, ?, ?, 1)")
    .run("bakery-b", "Sample Bakery B", "0000000000", "Area B")
  db.prepare("INSERT INTO items (id, bakery_id, name, price, quantity, pickup_time) VALUES (?, ?, ?, ?, ?, ?)")
    .run("item-a", "bakery-a", "A Bun", 40, 5, "11:10 PM")

  // The PATCH handler scopes by cookie bakery_id; emulate by querying as bakery B.
  const asB = db.prepare("SELECT id FROM items WHERE id = ? AND bakery_id = ?").get("item-a", "bakery-b")
  assert.equal(asB, undefined, "Bakery B must not see Bakery A's item")

  const update = db.prepare("UPDATE items SET is_collected = 1 WHERE id = ? AND bakery_id = ?")
  assert.equal(update.run("item-a", "bakery-b").changes, 0, "Bakery B must not modify Bakery A's item")
  assert.equal(db.prepare("SELECT is_collected FROM items WHERE id = 'item-a'").get().is_collected, 0)
  db.close()
})

test("public tray projection excludes bakery phone and customer phone", () => {
  const db = createFixture()
  db.prepare("INSERT INTO bakeries (id, name, phone, area, approved) VALUES (?, ?, ?, ?, 1)").run("test-bakery-1", "Sample Bakery", "0000000000", "Sample Area")
  db.prepare("INSERT INTO items (id, bakery_id, name, price, quantity, pickup_time) VALUES (?, ?, ?, ?, ?, ?)").run("test-item-1", "test-bakery-1", "Sample Bun", 50, 1, "11:10 PM")
  const publicItems = db.prepare(`SELECT i.id, i.name, i.price, i.quantity, i.pickup_time, b.name AS bakery_name, b.area AS bakery_area
    FROM items i JOIN bakeries b ON i.bakery_id = b.id WHERE i.active = 1 AND i.is_archived = 0`).all()
  assert.equal(Object.hasOwn(publicItems[0], "phone"), false)
  assert.equal(Object.hasOwn(publicItems[0], "customer_phone"), false)
  db.close()
})
