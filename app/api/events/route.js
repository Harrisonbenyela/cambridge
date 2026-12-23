import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

const ALLOWED_CATEGORIES = new Set([
  "academic_calendar",
  "admissions",
  "notification",
  "student_life",
]);

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");

  const events =
    category && ALLOWED_CATEGORIES.has(category)
      ? await sql`
          SELECT id, id AS "_id", title_en, title_fr, description_en, description_fr,
                 date, end_date AS "endDate", category, pinned, created_at
          FROM events
          WHERE category = ${category}
          ORDER BY pinned DESC, date ASC
        `
      : await sql`
          SELECT id, id AS "_id", title_en, title_fr, description_en, description_fr,
                 date, end_date AS "endDate", category, pinned, created_at
          FROM events
          ORDER BY pinned DESC, date ASC
        `;

  return NextResponse.json(events);
}

export async function POST(req) {
  try {
    const body = await req.json().catch(() => ({}));
    const title_en = String(body.title_en || "").trim();
    if (!title_en || !body.date) {
      return NextResponse.json({ error: "Title and date are required." }, { status: 400 });
    }

    const category = ALLOWED_CATEGORIES.has(body.category)
      ? body.category
      : "academic_calendar";

    const rows = await sql`
      INSERT INTO events (title_en, title_fr, description_en, description_fr, date, end_date, category, pinned)
      VALUES (
        ${title_en},
        ${String(body.title_fr || "")},
        ${String(body.description_en || "")},
        ${String(body.description_fr || "")},
        ${body.date},
        ${body.endDate || null},
        ${category},
        ${Boolean(body.pinned)}
      )
      RETURNING id, id AS "_id", title_en, title_fr, description_en, description_fr,
                date, end_date AS "endDate", category, pinned, created_at
    `;

    return NextResponse.json(rows[0], { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not create event." }, { status: 500 });
  }
}