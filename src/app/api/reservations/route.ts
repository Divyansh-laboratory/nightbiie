import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

function makeCode() {
  return `NB-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { item_id, name, phone, customer_name, customer_phone } = body;
    const customerName = name || customer_name;
    const customerPhone = phone || customer_phone;
    if (!item_id || !customerName || !customerPhone) {
      return NextResponse.json({ error: "Item, name and phone are required" }, { status: 400 });
    }

    const db = getDb();
    const reserve = db.transaction(() => {
      const item = db.prepare("SELECT id, quantity FROM items WHERE id = ? AND active = 1 AND is_archived = 0").get(item_id) as { id: string; quantity: number } | undefined;
      if (!item || item.quantity < 1) return null;
      const updated = db.prepare("UPDATE items SET quantity = quantity - 1 WHERE id = ? AND quantity > 0").run(item_id);
      if (updated.changes !== 1) return null;
      let code = makeCode();
      while (db.prepare("SELECT 1 FROM reservations WHERE code = ?").get(code)) code = makeCode();
      const id = `reservation-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      db.prepare(`INSERT INTO reservations (id, item_id, code, customer_name, customer_phone, status)
                  VALUES (?, ?, ?, ?, ?, 'active')`).run(id, item_id, code, String(customerName).trim(), String(customerPhone).trim());
      return { id, code };
    })();

    if (!reserve) return NextResponse.json({ error: "This tray just sold out" }, { status: 409 });
    return NextResponse.json({ success: true, reservation: reserve }, { status: 201 });
  } catch (error) {
    console.error("Create reservation error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
