import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/db";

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

    // First verify the item belongs to this bakery
    const { data: item, error: fetchError } = await db
      .from("items")
      .select("id")
      .eq("id", id)
      .eq("bakery_id", bakeryId)
      .single();

    if (fetchError || !item) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }

    const updates: Record<string, any> = {};
    if (typeof body.quantity === "number" && Number.isInteger(body.quantity) && body.quantity >= 0) {
      updates.quantity = body.quantity;
    }
    if (typeof body.isCollected === "number" || typeof body.isCollected === "boolean") {
      updates.is_collected = Boolean(body.isCollected);
    }
    if (typeof body.active === "number" || typeof body.active === "boolean") {
      updates.active = Boolean(body.active);
    }

    if (!Object.keys(updates).length) {
      return NextResponse.json({ error: "No valid updates" }, { status: 400 });
    }

    const { error: updateError } = await db
      .from("items")
      .update(updates)
      .eq("id", id)
      .eq("bakery_id", bakeryId);

    if (updateError) throw updateError;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Update item error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
