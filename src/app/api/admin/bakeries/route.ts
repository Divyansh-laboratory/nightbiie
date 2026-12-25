import { connection, NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  // Live admin data under cacheComponents: opt out of static caching per request.
  await connection();
  try {
    const bakeries = getDb().prepare(
      "SELECT id, name, area, approved, created_at FROM bakeries ORDER BY created_at DESC"
    ).all();
    return NextResponse.json({ success: true, bakeries });
  } catch (error) {
    console.error("Get bakeries error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
