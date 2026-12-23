import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

const ALLOWED_CATEGORIES = new Set([
  "campus",
  "classroom",
  "events",
  "sports",
  "staff",
  "other",
]);

export async function PUT(req, { params }) {
  try {
    const { id } = await params;
    const itemId = Number(id);
    if (!Number.isInteger(itemId) || itemId <= 0) {
      return NextResponse.json({ error: "Invalid ID." }, { status: 400 });
    }

    const body = await req.json().catch(() => ({}));
    const existingRows = await sql`SELECT * FROM gallery_items WHERE id = ${itemId} LIMIT 1`;
    const cur = existingRows[0];
    if (!cur) {
      return NextResponse.json({ error: "Gallery item not found." }, { status: 404 });
    }

    const category =
      body.category && ALLOWED_CATEGORIES.has(body.category)
        ? body.category
        : cur.category;

    const rows = await sql`
      UPDATE gallery_items
      SET
        category = ${category},
        caption_en = ${body.caption_en === undefined ? cur.caption_en : String(body.caption_en)},
        caption_fr = ${body.caption_fr === undefined ? cur.caption_fr : String(body.caption_fr)},
        show_on_home_slideshow = ${
          body.showOnHomeSlideshow === undefined
            ? cur.show_on_home_slideshow
            : Boolean(body.showOnHomeSlideshow)
        },
        sort_order = ${
          body.order === undefined || !Number.isFinite(Number(body.order))
            ? cur.sort_order
            : Number(body.order)
        },
        updated_at = now()
      WHERE id = ${itemId}
      RETURNING
        id,
        id AS "_id",
        type,
        url,
        thumbnail_url AS "thumbnailUrl",
        category,
        caption_en,
        caption_fr,
        show_on_home_slideshow AS "showOnHomeSlideshow",
        sort_order AS "order",
        created_at AS "createdAt"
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
    const itemId = Number(id);
    if (!Number.isInteger(itemId) || itemId <= 0) {
      return NextResponse.json({ error: "Invalid ID." }, { status: 400 });
    }
    await sql`DELETE FROM gallery_items WHERE id = ${itemId}`;
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not delete." }, { status: 500 });
  }
}