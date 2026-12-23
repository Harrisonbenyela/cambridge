import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

const ALLOWED_CATEGORIES = new Set([
  "founder",
  "teacher",
  "admin",
  "department_head",
]);

export async function PUT(req, { params }) {
  try {
    const { id } = await params;
    const staffId = Number(id);
    if (!Number.isInteger(staffId) || staffId <= 0) {
      return NextResponse.json({ error: "Invalid ID." }, { status: 400 });
    }

    const body = await req.json().catch(() => ({}));
    const existingRows = await sql`SELECT * FROM staff_members WHERE id = ${staffId} LIMIT 1`;
    const cur = existingRows[0];
    if (!cur) {
      return NextResponse.json({ error: "Staff member not found." }, { status: 404 });
    }

    const category =
      body.category && ALLOWED_CATEGORIES.has(body.category)
        ? body.category
        : cur.category;

    const rows = await sql`
      UPDATE staff_members
      SET
        name = ${body.name === undefined ? cur.name : String(body.name).trim()},
        category = ${category},
        role_en = ${body.role_en === undefined ? cur.role_en : String(body.role_en)},
        role_fr = ${body.role_fr === undefined ? cur.role_fr : String(body.role_fr)},
        bio_en = ${body.bio_en === undefined ? cur.bio_en : String(body.bio_en)},
        bio_fr = ${body.bio_fr === undefined ? cur.bio_fr : String(body.bio_fr)},
        photo_url = ${body.photoUrl === undefined ? cur.photo_url : String(body.photoUrl)},
        sort_order = ${
          body.order === undefined || !Number.isFinite(Number(body.order))
            ? cur.sort_order
            : Number(body.order)
        },
        updated_at = now()
      WHERE id = ${staffId}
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

    return NextResponse.json(rows[0]);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not update." }, { status: 500 });
  }
}

export async function DELETE(_req, { params }) {
  try {
    const { id } = await params;
    const staffId = Number(id);
    if (!Number.isInteger(staffId) || staffId <= 0) {
      return NextResponse.json({ error: "Invalid ID." }, { status: 400 });
    }
    await sql`DELETE FROM staff_members WHERE id = ${staffId}`;
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not delete." }, { status: 500 });
  }
}