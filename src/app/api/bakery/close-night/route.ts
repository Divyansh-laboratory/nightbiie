import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb, initSchema } from "@/lib/db";

export async function POST() {
  const bakeryId = (await cookies()).get("nightbite_bakery")?.value;
  if (!bakeryId) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  try {
    const db = getDb();
    await initSchema();
    const result = await db.execute({
      sql: "UPDATE items SET active = 0, is_archived = 1 WHERE bakery_id = ? AND is_collected = 0",
      args: [bakeryId],
    });
    return NextResponse.json({ success: true, archived: result.rowsAffected });
  } catch (error) {
    console.error("Close night error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
