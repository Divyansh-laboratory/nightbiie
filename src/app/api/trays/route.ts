import { connection, NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  await connection();
  try {
    const db = getDb();
    const { data: items, error } = await db
      .from("items")
      .select(`
        id, name, price, quantity, pickup_time, category,
        bakeries (name, area)
      `)
      .eq("active", true)
      .eq("is_archived", false)
      .eq("is_collected", false)
      .gt("quantity", 0)
      .order("created_at", { ascending: false });

    if (error) throw error;

    const formattedItems = (items || []).map((item: any) => ({
      ...item,
      bakery_name: item.bakeries?.name,
      bakery_area: item.bakeries?.area
    }));

    return NextResponse.json({ success: true, items: formattedItems });
  } catch (error) {
    console.error("Get trays error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
