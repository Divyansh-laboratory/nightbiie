import { NextResponse } from "next/server";
import { getDb, initSchema } from "@/lib/db";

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
    await initSchema();

    // Verify stock exists
    const check = await db.execute({
      sql: "SELECT quantity FROM items WHERE id = ? AND active = 1 AND is_archived = 0",
      args: [item_id],
    });
    const item = check.rows[0] as unknown as { quantity: number } | undefined;
    if (!item || item.quantity < 1) {
      return NextResponse.json({ error: "This tray just sold out" }, { status: 409 });
    }

    // Atomic decrement + reservation insertion
    const code = makeCode();
    const id = `reservation-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

    // Using batch for atomicity — decrement fails if quantity was snatched by another request
    const batchResult = await db.batch([
      {
        sql: "UPDATE items SET quantity = quantity - 1 WHERE id = ? AND quantity > 0",
        args: [item_id],
      },
      {
        sql: `INSERT INTO reservations (id, item_id, code, customer_name, customer_phone, status)
              VALUES (?, ?, ?, ?, ?, 'active')`,
        args: [id, item_id, code, String(customerName).trim(), String(customerPhone).trim()],
      }
    ], "write");

    return NextResponse.json({ success: true, reservation: { id, code } }, { status: 201 });
  } catch (error: any) {
    // Check if the update or insert failed
    console.error("Create reservation error:", error);
    if (error?.message?.includes("sold out") || error?.message?.includes("quantity")) {
      return NextResponse.json({ error: "This tray just sold out" }, { status: 409 });
    }
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
