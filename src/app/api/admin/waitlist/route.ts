import { connection, NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  // Live admin data under cacheComponents: opt out of static caching per request.
  await connection();
  try {
    const signups = getDb().prepare(
      "SELECT id, name, email, role, business_name, location, created_at FROM waitlist ORDER BY created_at DESC"
    ).all();
    return NextResponse.json({ success: true, signups });
  } catch (error) {
    console.error("Get waitlist error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
