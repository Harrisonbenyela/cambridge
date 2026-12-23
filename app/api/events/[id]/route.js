import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

const ALLOWED_CATEGORIES = new Set([
  "academic_calendar",
  "admissions",
  "notification",
  "student_life",
]);

export async function PUT(req, { params }) {
  try {
    const { id } = await params;
    const eventId = Number(id);
    if (!Number.isInteger(eventId) || eventId <= 0) {
      return NextResponse.json({ error: "Invalid ID." }, { status: 400 });
    }

    const body = await req.json().catch(() => ({}));
    const existingRows = await sql`SELECT * FROM events WHERE id = ${eventId} LIMIT 1`;
    const cur = existingRows[0];
    if (!cur) {
      return NextResponse.json({ error: "Event not found." }, { status: 404 });
    }

    const category =
      body.category && ALLOWED_CATEGORIES.has(body.category)
        ? body.category
        : cur.category;

    const rows = await sql`
      UPDATE events
      SET
        title_en = ${body.title_en ?? cur.title_en},
        title_fr = ${body.title_fr ?? cur.title_fr},
        description_en = ${body.description_en ?? cur.description_en},
        description_fr = ${body.description_fr ?? cur.description_fr},
        date = ${body.date ?? cur.date},
        end_date = ${body.endDate === undefined ? cur.end_date : body.endDate || null},
        category = ${category},
        pinned = ${body.pinned === undefined ? cur.pinned : Boolean(body.pinned)},
        updated_at = now()
      WHERE id = ${eventId}
      RETURNING id, id AS "_id", title_en, title_fr, description_en, description_fr,
                date, end_date AS "endDate", category, pinned, updated_at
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
    const eventId = Number(id);
    if (!Number.isInteger(eventId) || eventId <= 0) {
      return NextResponse.json({ error: "Invalid ID." }, { status: 400 });
    }
    await sql`DELETE FROM events WHERE id = ${eventId}`;
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not delete." }, { status: 500 });
  }
}