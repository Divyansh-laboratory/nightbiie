import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb, initSchema } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const cookieStore = await cookies();
    const bakery_id = body.bakery_id || cookieStore.get("nightbite_bakery")?.value;
    const { name, price, quantity, pickup_time, handoffTime, category, delivery_available } = body;
    const resolvedPickupTime = pickup_time || handoffTime;

    if (!bakery_id || !name || !price || !quantity || !resolvedPickupTime) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const db = getDb();
    await initSchema();

    const bakeryResult = await db.execute({
      sql: "SELECT id, approved FROM bakeries WHERE id = ?",
      args: [bakery_id],
    });
    const bakery = bakeryResult.rows[0] as unknown as { id: string; approved: number } | undefined;

    if (!bakery) {
      return NextResponse.json({ error: "Bakery not found" }, { status: 404 });
    }

    if (!bakery.approved) {
      return NextResponse.json({ error: "Bakery not approved" }, { status: 403 });
    }

    const id = `item-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    await db.execute({
      sql: `INSERT INTO items (id, bakery_id, name, price, quantity, pickup_time, delivery_available, category)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [id, bakery_id, name, price, quantity, resolvedPickupTime, delivery_available ? 1 : 0, category || "Bakery"],
    });

    return NextResponse.json({ success: true, item: { id, name, price, quantity } });
  } catch (error) {
    console.error("Create item error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const cookieStore = await cookies();
    const bakery_id = searchParams.get("bakery_id") || cookieStore.get("nightbite_bakery")?.value;

    const db = getDb();
    await initSchema();

    if (bakery_id) {
      const itemsResult = await db.execute({
        sql: `SELECT i.id, i.name, i.price, i.quantity, i.pickup_time, i.pickup_time as handoffTime,
                  i.category, i.is_collected, i.is_collected as isCollected, i.delivery_available, i.active, i.created_at,
                  b.name as bakery_name, b.area as bakery_area
           FROM items i JOIN bakeries b ON i.bakery_id = b.id
           WHERE i.bakery_id = ? ORDER BY i.created_at DESC`,
        args: [bakery_id],
      });
      return NextResponse.json({ items: itemsResult.rows });
    }

    const itemsResult = await db.execute(
      `SELECT i.id, i.name, i.price, i.quantity, i.pickup_time, i.pickup_time as handoffTime,
                i.category, i.is_collected, i.is_collected as isCollected, i.delivery_available, i.active, i.created_at,
                b.name as bakery_name, b.area as bakery_area
         FROM items i JOIN bakeries b ON i.bakery_id = b.id
         WHERE i.active = 1 AND i.quantity > 0 ORDER BY i.created_at DESC`
    );

    return NextResponse.json({ items: itemsResult.rows });
  } catch (error) {
    console.error("Get items error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
