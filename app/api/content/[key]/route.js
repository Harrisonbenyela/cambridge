import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function GET(_req, { params }) {
  const { key } = await params;
  const rows = await sql`
    SELECT id, key, en, fr, updated_at
    FROM site_content
    WHERE key = ${key}
    LIMIT 1
  `;
  return NextResponse.json(rows[0] || { key, en: {}, fr: {} });
}

export async function PUT(req, { params }) {
  try {
    const { key } = await params;
    const body = await req.json().catch(() => ({}));
    const en = body.en && typeof body.en === "object" ? body.en : {};
    const fr = body.fr && typeof body.fr === "object" ? body.fr : {};

    const rows = await sql`
      INSERT INTO site_content (key, en, fr, updated_at)
      VALUES (${key}, ${JSON.stringify(en)}::jsonb, ${JSON.stringify(fr)}::jsonb, now())
      ON CONFLICT (key)
      DO UPDATE SET en = EXCLUDED.en, fr = EXCLUDED.fr, updated_at = now()
      RETURNING id, key, en, fr, updated_at
    `;
    return NextResponse.json(rows[0]);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not save content." }, { status: 500 });
  }
}