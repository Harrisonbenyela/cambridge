import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

const ALLOWED_TYPES = new Set(["inquiry", "recommendation"]);

export async function GET() {
  const inquiries = await sql`
    SELECT
      id,
      id AS "_id",
      parent_name AS "parentName",
      phone,
      email,
      child_class AS "childClass",
      type,
      message,
      status,
      created_at AS "createdAt"
    FROM inquiries
    ORDER BY created_at DESC
  `;
  return NextResponse.json(inquiries);
}

export async function POST(req) {
  try {
    const body = await req.json().catch(() => ({}));
    const parentName = String(body.parentName || "").trim();
    const message = String(body.message || "").trim();

    if (!parentName || !message) {
      return NextResponse.json(
        { error: "Name and message are required." },
        { status: 400 }
      );
    }

    const type = ALLOWED_TYPES.has(body.type) ? body.type : "inquiry";

    const rows = await sql`
      INSERT INTO inquiries (parent_name, phone, email, child_class, type, message)
      VALUES (
        ${parentName},
        ${String(body.phone || "").trim()},
        ${String(body.email || "").trim()},
        ${String(body.childClass || "").trim()},
        ${type},
        ${message}
      )
      RETURNING
        id,
        id AS "_id",
        parent_name AS "parentName",
        phone,
        email,
        child_class AS "childClass",
        type,
        message,
        status,
        created_at AS "createdAt"
    `;

    return NextResponse.json(rows[0], { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Could not submit your message." },
      { status: 500 }
    );
  }
}