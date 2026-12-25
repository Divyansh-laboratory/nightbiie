import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb, initSchema } from "@/lib/db";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const bakeryId = (await cookies()).get("nightbite_bakery")?.value;
    if (!bakeryId) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

    const { id } = await params;
    const body = await request.json();
    const db = getDb();
    await initSchema();
    const itemResult = await db.execute({
      sql: "SELECT id FROM items WHERE id = ? AND bakery_id = ?",
      args: [id, bakeryId],
    });
    if (!itemResult.rows.length) return NextResponse.json({ error: "Item not found" }, { status: 404 });

    const updates: string[] = [];
    const values: (string | number)[] = [];
    if (typeof body.quantity === "number" && Number.isInteger(body.quantity) && body.quantity >= 0) {
      updates.push("quantity = ?");
      values.push(body.quantity);
    }
    if (typeof body.isCollected === "number") {
      updates.push("is_collected = ?");
      values.push(body.isCollected ? 1 : 0);
    }
    if (typeof body.active === "number") {
      updates.push("active = ?");
      values.push(body.active ? 1 : 0);
    }
    if (!updates.length) return NextResponse.json({ error: "No valid updates" }, { status: 400 });
    values.push(id, bakeryId);
    await db.execute({
      sql: `UPDATE items SET ${updates.join(", ")} WHERE id = ? AND bakery_id = ?`,
      args: values,
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Update item error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
