import { NextResponse } from "next/server";
import { getDb, initSchema } from "@/lib/db";

export async function GET(_request: Request, { params }: { params: Promise<{ code: string }> }) {
  try {
    const { code } = await params;
    const db = getDb();
    await initSchema();
    const result = await db.execute({
      sql: `SELECT r.id, r.code AS reservationCode, r.customer_name AS customerName, r.status,
                  i.name AS itemName, i.price, i.pickup_time AS handoffTime
            FROM reservations r JOIN items i ON i.id = r.item_id WHERE r.code = ?`,
      args: [code],
    });
    const reservation = result.rows[0];
    if (!reservation) return NextResponse.json({ error: "Reservation not found" }, { status: 404 });
    return NextResponse.json({ success: true, reservation });
  } catch (error) {
    console.error("Get reservation error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ code: string }> }) {
  try {
    const { code } = await params;
    const db = getDb();
    await initSchema();
    const check = await db.execute({
      sql: "SELECT item_id FROM reservations WHERE code = ? AND status = 'active'",
      args: [code],
    });
    const reservation = check.rows[0] as unknown as { item_id: string } | undefined;
    if (!reservation) return NextResponse.json({ error: "Active reservation not found" }, { status: 404 });
    await db.batch([
      {
        sql: "UPDATE reservations SET status = 'cancelled' WHERE code = ? AND status = 'active'",
        args: [code],
      },
      {
        sql: "UPDATE items SET quantity = quantity + 1 WHERE id = ? AND active = 1",
        args: [reservation.item_id],
      }
    ]);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Cancel reservation error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
