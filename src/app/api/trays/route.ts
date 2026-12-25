import { connection, NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  // Live inventory under cacheComponents: opt out of static caching per request.
  await connection();
  try {
    const db = getDb();
    const items = db.prepare(`
      SELECT i.id, i.name, i.price, i.quantity, i.pickup_time, i.category,
             b.name AS bakery_name, b.area AS bakery_area
      FROM items i JOIN bakeries b ON i.bakery_id = b.id
      WHERE i.active = 1 AND i.is_archived = 0 AND i.is_collected = 0 AND i.quantity > 0 AND b.approved = 1
      ORDER BY i.created_at DESC
    `).all();
    return NextResponse.json({ success: true, items });
  } catch (error) {
    console.error("Get trays error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
