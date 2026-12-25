import { createClient } from "@libsql/client";

const url = process.env.TURSO_DATABASE_URL || "file:nightbite.db";
const authToken = process.env.TURSO_AUTH_TOKEN;
const client = createClient({ url, authToken });

async function seed() {
  await client.execute(`
    CREATE TABLE IF NOT EXISTS bakeries (
      id TEXT PRIMARY KEY, name TEXT NOT NULL, phone TEXT NOT NULL,
      area TEXT NOT NULL, approved INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
  await client.execute(`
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
  `);
  await client.execute(`
    CREATE TABLE IF NOT EXISTS reservations (
      id TEXT PRIMARY KEY, item_id TEXT NOT NULL, code TEXT NOT NULL UNIQUE,
      customer_name TEXT NOT NULL, customer_phone TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'reserved',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (item_id) REFERENCES items(id)
    );
  `);

  await client.execute("DELETE FROM reservations WHERE item_id IN (SELECT id FROM items WHERE bakery_id LIKE 'demo-%')");
  await client.execute("DELETE FROM items WHERE bakery_id LIKE 'demo-%'");
  await client.execute("DELETE FROM bakeries WHERE id LIKE 'demo-%'");

  await client.execute({
    sql: "INSERT INTO bakeries (id, name, phone, area, approved) VALUES (?, ?, ?, ?, ?)",
    args: ["demo-bakery-1", "Sample Demo Bakery (Ghaziabad)", "0000000000", "Demo Area", 1],
  });

  await client.execute({
    sql: "INSERT INTO items (id, bakery_id, name, price, quantity, pickup_time, category) VALUES (?, ?, ?, ?, ?, ?, ?)",
    args: ["demo-item-1", "demo-bakery-1", "Sample Cardamom Bun", 45, 6, "11:10 PM", "Bakery"],
  });
  await client.execute({
    sql: "INSERT INTO items (id, bakery_id, name, price, quantity, pickup_time, category) VALUES (?, ?, ?, ?, ?, ?, ?)",
    args: ["demo-item-2", "demo-bakery-1", "Sample Butter Croissant", 35, 4, "11:20 PM", "Bakery"],
  });
  await client.execute({
    sql: "INSERT INTO items (id, bakery_id, name, price, quantity, pickup_time, category) VALUES (?, ?, ?, ?, ?, ?, ?)",
    args: ["demo-item-3", "demo-bakery-1", "Sample Choco Cookie", 30, 2, "11:15 PM", "Dessert"],
  });

  const countRes = await client.execute("SELECT COUNT(*) AS c FROM items WHERE id LIKE 'demo-%'");
  const count = Number(countRes.rows[0]?.c || 0);
  console.log(`Seeded ${count} sample items under 1 sample bakery (all labeled 'Sample/demo').`);
}

seed().catch(console.error);
