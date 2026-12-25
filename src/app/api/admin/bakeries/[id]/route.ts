import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    if (typeof body.approved !== "boolean") {
      return NextResponse.json({ error: "approved must be boolean" }, { status: 400 });
    }
    const result = getDb().prepare("UPDATE bakeries SET approved = ? WHERE id = ?").run(body.approved ? 1 : 0, id);
    if (result.changes !== 1) return NextResponse.json({ error: "Bakery not found" }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Update bakery error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
