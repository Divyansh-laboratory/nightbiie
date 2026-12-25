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

    // Read current item stock
    const { data: item, error: fetchError } = await db
      .from("items")
      .select("id, quantity")
      .eq("id", item_id)
      .eq("active", true)
      .eq("is_archived", false)
      .single();

    if (fetchError || !item || item.quantity < 1) {
      return NextResponse.json({ error: "This tray just sold out" }, { status: 409 });
    }

    // Decrement stock
    const { error: updateError } = await db
      .from("items")
      .update({ quantity: item.quantity - 1 })
      .eq("id", item_id)
      .gt("quantity", 0);

    if (updateError) {
      return NextResponse.json({ error: "This tray just sold out" }, { status: 409 });
    }

    const code = makeCode();
    const id = `reservation-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

    const { error: insertError } = await db
      .from("reservations")
      .insert({
        id,
        item_id,
        code,
        customer_name: String(customerName).trim(),
        customer_phone: String(customerPhone).trim(),
        status: "active",
      });

    if (insertError) {
      // Revert stock if reservation fails
      await db
        .from("items")
        .update({ quantity: item.quantity })
        .eq("id", item_id);
      throw insertError;
    }

    return NextResponse.json({ success: true, reservation: { id, code } }, { status: 201 });
  } catch (error) {
    console.error("Create reservation error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
