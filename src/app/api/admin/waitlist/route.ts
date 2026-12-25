import { connection, NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  await connection();
  try {
    const { data: signups, error } = await getDb()
      .from("waitlist")
      .select("id, name, email, role, business_name, location, created_at")
      .order("created_at", { ascending: false });

    if (error) throw error;

    return NextResponse.json({ success: true, signups: signups || [] });
  } catch (error) {
    console.error("Get waitlist error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
