import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

const ALLOWED_CATEGORIES = new Set([
  "founder",
  "teacher",
  "admin",
  "department_head",
]);

export async function GET() {
  const staff = await sql`
    SELECT
      id,
      id AS "_id",
      name,
      category,
      role_en,
      role_fr,
      bio_en,
      bio_fr,
      photo_url AS "photoUrl",
      sort_order AS "order"
    FROM staff_members
    ORDER BY category ASC, sort_order ASC, id ASC
  `;
  return NextResponse.json(staff);
}

export async function POST(req) {
  try {
    const body = await req.json().catch(() => ({}));
    const name = String(body.name || "").trim();
    if (!name) {
      return NextResponse.json({ error: "Name is required." }, { status: 400 });
    }

    const category = ALLOWED_CATEGORIES.has(body.category)
      ? body.category
      : "teacher";

    const rows = await sql`
      INSERT INTO staff_members (
        name, category, role_en, role_fr, bio_en, bio_fr, photo_url, sort_order
      )
      VALUES (
        ${name},
        ${category},
        ${String(body.role_en || "")},
        ${String(body.role_fr || "")},
        ${String(body.bio_en || "")},
        ${String(body.bio_fr || "")},
        ${String(body.photoUrl || "")},
        ${Number.isFinite(Number(body.order)) ? Number(body.order) : 0}
      )
      RETURNING
        id,
        id AS "_id",
        name,
        category,
        role_en,
        role_fr,
        bio_en,
        bio_fr,
        photo_url AS "photoUrl",
        sort_order AS "order"
    `;

    return NextResponse.json(rows[0], { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Could not create staff member." },
      { status: 500 }
    );
  }
}