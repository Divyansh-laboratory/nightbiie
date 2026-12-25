import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const bakery_id = body.bakery_id || (await cookies()).get("nightbite_bakery")?.value;
    const { name, price, quantity, pickup_time, handoffTime, category, delivery_available } = body;
    const resolvedPickupTime = pickup_time || handoffTime;

    if (!bakery_id || !name || !price || !quantity || !resolvedPickupTime) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const db = getDb();

    // Verify bakery exists and is approved
    const { data: bakery, error: bakeryError } = await db
      .from("bakeries")
      .select("id, approved")
      .eq("id", bakery_id)
      .single();

    if (bakeryError || !bakery) {
      return NextResponse.json({ error: "Bakery not found" }, { status: 404 });
    }

    if (!bakery.approved) {
      return NextResponse.json({ error: "Bakery not approved" }, { status: 403 });
    }

    const id = `item-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

    const { error: insertError } = await db
      .from("items")
      .insert({
        id,
        bakery_id,
        name,
        price,
        quantity,
        pickup_time: resolvedPickupTime,
        delivery_available: Boolean(delivery_available),
        category: category || "Bakery"
      });

    if (insertError) throw insertError;

    return NextResponse.json({ success: true, item: { id, name, price, quantity } });
  } catch (error) {
    console.error("Create item error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const bakery_id = searchParams.get("bakery_id") || (await cookies()).get("nightbite_bakery")?.value;

    const db = getDb();

    if (bakery_id) {
      const { data: items, error } = await db
        .from("items")
        .select(`
          id, name, price, quantity, pickup_time,
          category, is_collected, delivery_available, active, created_at,
          bakeries (name, area)
        `)
        .eq("bakery_id", bakery_id)
        .order("created_at", { ascending: false });

      if (error) throw error;

      // Map Supabase relation format to match expected API shape
      const formattedItems = (items || []).map((item: any) => ({
        ...item,
        handoffTime: item.pickup_time,
        isCollected: item.is_collected,
        bakery_name: item.bakeries?.name,
        bakery_area: item.bakeries?.area
      }));

      return NextResponse.json({ items: formattedItems });
    }

    const { data: items, error } = await db
      .from("items")
      .select(`
        id, name, price, quantity, pickup_time, category,
        bakeries (name, area)
      `)
      .eq("active", true)
      .gt("quantity", 0)
      .order("created_at", { ascending: false });

    if (error) throw error;

    const formattedItems = (items || []).map((item: any) => ({
      ...item,
      bakery_name: item.bakeries?.name,
      bakery_area: item.bakeries?.area
    }));

    return NextResponse.json({ items: formattedItems });
  } catch (error) {
    console.error("Get items error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
