import { connection, NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  await connection();
  try {
    const { data: bakeries, error } = await getDb()
      .from("bakeries")
      .select("id, name, area, approved, created_at")
      .order("created_at", { ascending: false });

    if (error) throw error;

    return NextResponse.json({ success: true, bakeries: bakeries || [] });
  } catch (error) {
    console.error("Get bakeries error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
