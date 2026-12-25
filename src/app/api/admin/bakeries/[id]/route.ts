import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    if (typeof body.approved !== "boolean") {
      return NextResponse.json({ error: "approved must be boolean" }, { status: 400 });
    }

    const { error } = await getDb()
      .from("bakeries")
      .update({ approved: body.approved })
      .eq("id", id);

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Update bakery error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
