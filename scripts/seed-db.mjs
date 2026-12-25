// Seeds the local SQLite DB with clearly-labeled DEMO data so the app has
// content on first run. Every record is id-prefixed "demo-" and named
// "Sample ..." so it is never mistaken for a real bakery, order or review.
//
// Runs with plain Node (better-sqlite3 is a native CJS module we import via
// the ESM default). Schema mirrors src/lib/db.ts exactly.
import Database from "better-sqlite3";
import path from "path";

const DB_PATH = path.join(process.cwd(), "nightbite.db");
const db = new Database(DB_PATH);
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

db.exec(`
  CREATE TABLE IF NOT EXISTS bakeries (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, phone TEXT NOT NULL,
    area TEXT NOT NULL, approved INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS items (
    id TEXT PRIMARY KEY, bakery_id TEXT NOT NULL, name TEXT NOT NULL,
    price INTEGER NOT NULL, quantity INTEGER NOT NULL, pickup_time TEXT NOT NULL,
    delivery_available INTEGER NOT NULL DEFAULT 0,
    category TEXT NOT NULL DEFAULT 'Bakery',
    is_collected INTEGER NOT NULL DEFAULT 0,
    active INTEGER NOT NULL DEFAULT 1, is_archived INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (bakery_id) REFERENCES bakeries(id)
  );
  CREATE TABLE IF NOT EXISTS reservations (
    id TEXT PRIMARY KEY, item_id TEXT NOT NULL, code TEXT NOT NULL UNIQUE,
    customer_name TEXT NOT NULL, customer_phone TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'reserved',
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (item_id) REFERENCES items(id)
  );
`);

// Idempotent: clear demo rows (and anything hanging off the demo bakery) then re-insert.
// E2E runs create non-demo items under the demo bakery, so key off bakery_id to keep the
// demo-bakery delete free of foreign-key violations.
db.exec("DELETE FROM reservations WHERE item_id IN (SELECT id FROM items WHERE bakery_id LIKE 'demo-%')");
db.exec("DELETE FROM items WHERE bakery_id LIKE 'demo-%'");
db.exec("DELETE FROM bakeries WHERE id LIKE 'demo-%'");

const insertBakery = db.prepare(
  "INSERT INTO bakeries (id, name, phone, area, approved) VALUES (?, ?, ?, ?, ?)"
);
const insertItem = db.prepare(
  "INSERT INTO items (id, bakery_id, name, price, quantity, pickup_time, category) VALUES (?, ?, ?, ?, ?, ?, ?)"
);

insertBakery.run("demo-bakery-1", "Sample Demo Bakery (Ghaziabad)", "0000000000", "Demo Area", 1);
insertItem.run("demo-item-1", "demo-bakery-1", "Sample Cardamom Bun", 45, 6, "11:10 PM", "Bakery");
insertItem.run("demo-item-2", "demo-bakery-1", "Sample Butter Croissant", 35, 4, "11:20 PM", "Bakery");
insertItem.run("demo-item-3", "demo-bakery-1", "Sample Choco Cookie", 30, 2, "11:15 PM", "Dessert");

const count = db.prepare("SELECT COUNT(*) AS c FROM items WHERE id LIKE 'demo-%'").get().c;
db.close();
console.log(`Seeded ${count} sample items under 1 sample bakery (all labeled 'Sample/demo').`);
