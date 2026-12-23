import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { verifyPassword, signToken, AUTH_COOKIE } from "@/lib/auth";

export async function POST(req) {
  try {
    const body = await req.json().catch(() => ({}));
    const username = String(body.username || "").trim();
    const password = String(body.password || "");

    if (!username || !password) {
      return NextResponse.json(
        { error: "Username and password are required." },
        { status: 400 }
      );
    }

    const rows = await sql`
      SELECT id, username, password_hash
      FROM admins
      WHERE username = ${username}
      LIMIT 1
    `;
    const admin = rows[0];

    if (!admin || !verifyPassword(password, admin.password_hash)) {
      return NextResponse.json(
        { error: "Incorrect username or password." },
        { status: 401 }
      );
    }

    const token = await signToken({ id: String(admin.id), username: admin.username });
    const res = NextResponse.json({ ok: true, username: admin.username });
    res.cookies.set(AUTH_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Login failed." }, { status: 500 });
  }
}