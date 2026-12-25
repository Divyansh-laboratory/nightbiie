import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/db";

export async function POST() {
  const bakeryId = (await cookies()).get("nightbite_bakery")?.value;
  if (!bakeryId) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  try {
    const { data, error } = await getDb()
      .from("items")
      .update({ active: false, is_archived: true })
      .eq("bakery_id", bakeryId)
      .eq("is_collected", false)
      .select();

    if (error) throw error;

    return NextResponse.json({ success: true, archived: data?.length || 0 });
  } catch (error) {
    console.error("Close night error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
