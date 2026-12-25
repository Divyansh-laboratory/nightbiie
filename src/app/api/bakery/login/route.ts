import { NextResponse } from "next/server";
import { getDb, initSchema } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { username, password } = body;

    if (!username || !password) {
      return NextResponse.json({ error: "Missing credentials" }, { status: 400 });
    }

    const db = getDb();
    await initSchema();
    const result = await db.execute({
      sql: "SELECT id, name, phone, area, approved FROM bakeries WHERE id = ?",
      args: [username],
    });
    const bakery = result.rows[0] as unknown as { id: string; name: string; phone: string; area: string; approved: number } | undefined;

    if (!bakery) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    // Simple password check for pilot (password = bakery id for demo)
    if (password !== bakery.id) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    if (!bakery.approved) {
      return NextResponse.json({ error: "Bakery not approved yet" }, { status: 403 });
    }

    const response = NextResponse.json({
      success: true,
      bakery: {
        id: bakery.id,
        name: bakery.name,
        area: bakery.area,
      },
    });
    response.cookies.set("nightbite_bakery", bakery.id, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 12,
    });
    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
