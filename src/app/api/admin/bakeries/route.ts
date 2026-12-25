import { connection, NextResponse } from "next/server";
import { getDb, initSchema } from "@/lib/db";

export async function GET() {
  await connection();
  try {
    const db = getDb();
    await initSchema();
    const result = await db.execute(
      "SELECT id, name, area, approved, created_at FROM bakeries ORDER BY created_at DESC"
    );
    return NextResponse.json({ success: true, bakeries: result.rows });
  } catch (error) {
    console.error("Get bakeries error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
