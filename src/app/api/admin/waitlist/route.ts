import { connection, NextResponse } from "next/server";
import { getDb, initSchema } from "@/lib/db";

export async function GET() {
  await connection();
  try {
    const db = getDb();
    await initSchema();
    const result = await db.execute(
      "SELECT id, name, email, role, business_name, location, created_at FROM waitlist ORDER BY created_at DESC"
    );
    return NextResponse.json({ success: true, signups: result.rows });
  } catch (error) {
    console.error("Get waitlist error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
