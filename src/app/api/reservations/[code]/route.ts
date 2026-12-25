import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET(_request: Request, { params }: { params: Promise<{ code: string }> }) {
  try {
    const { code } = await params;
    const { data: reservation, error } = await getDb()
      .from("reservations")
      .select(`
        id, code, customer_name, status,
        items (name, price, pickup_time)
      `)
      .eq("code", code)
      .single();

    if (error || !reservation) return NextResponse.json({ error: "Reservation not found" }, { status: 404 });

    const itemData = reservation.items as unknown as { name: string; price: number; pickup_time: string } | null;

    return NextResponse.json({
      success: true,
      reservation: {
        id: reservation.id,
        reservationCode: reservation.code,
        customerName: reservation.customer_name,
        status: reservation.status,
        itemName: itemData?.name,
        price: itemData?.price,
        handoffTime: itemData?.pickup_time
      }
    });
  } catch (error) {
    console.error("Get reservation error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ code: string }> }) {
  try {
    const { code } = await params;
    const db = getDb();

    const { data: reservation, error: fetchError } = await db
      .from("reservations")
      .select("item_id")
      .eq("code", code)
      .eq("status", "active")
      .single();

    if (fetchError || !reservation) return NextResponse.json({ error: "Active reservation not found" }, { status: 404 });

    // Update reservation status
    const { error: resError } = await db
      .from("reservations")
      .update({ status: 'cancelled' })
      .eq("code", code);

    if (resError) throw resError;

    // Get item's current quantity
    const { data: item } = await db
      .from("items")
      .select("quantity")
      .eq("id", reservation.item_id)
      .single();

    if (item) {
      await db
        .from("items")
        .update({ quantity: item.quantity + 1 })
        .eq("id", reservation.item_id);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Cancel reservation error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
