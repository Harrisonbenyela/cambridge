import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

const ALLOWED_TYPES = new Set(["image", "video"]);
const ALLOWED_CATEGORIES = new Set([
  "campus",
  "classroom",
  "events",
  "sports",
  "staff",
  "other",
]);

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const slideshow = searchParams.get("slideshow");

  const filterCat = category && ALLOWED_CATEGORIES.has(category) ? category : null;
  const filterSlide = slideshow === "true";

  const items = await sql`
    SELECT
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
    FROM gallery_items
    WHERE (${filterCat}::text IS NULL OR category = ${filterCat})
      AND (${filterSlide}::boolean = false OR show_on_home_slideshow = true)
    ORDER BY sort_order ASC, created_at DESC
  `;

  return NextResponse.json(items);
}

export async function POST(req) {
  try {
    const body = await req.json().catch(() => ({}));
    const url = String(body.url || "").trim();
    const type = ALLOWED_TYPES.has(body.type) ? body.type : "image";
    const category = ALLOWED_CATEGORIES.has(body.category) ? body.category : "campus";

    if (!url || (!url.startsWith("https://") && !url.startsWith("http://"))) {
      return NextResponse.json({ error: "A valid media URL is required." }, { status: 400 });
    }

    const rows = await sql`
      INSERT INTO gallery_items (
        type, url, thumbnail_url, category, caption_en, caption_fr, show_on_home_slideshow, sort_order
      )
      VALUES (
        ${type},
        ${url},
        ${String(body.thumbnailUrl || "")},
        ${category},
        ${String(body.caption_en || "")},
        ${String(body.caption_fr || "")},
        ${Boolean(body.showOnHomeSlideshow)},
        ${Number.isFinite(Number(body.order)) ? Number(body.order) : 0}
      )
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

    return NextResponse.json(rows[0], { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not add media item." }, { status: 500 });
  }
}