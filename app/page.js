import { sql } from "@/lib/db";
import HomeContent from "@/components/HomeContent";

export const revalidate = 0; // always fetch fresh content edited from the admin panel

async function getData() {
  const [contentRows, slides, contactRows, admissionEvents] = await Promise.all([
    sql`SELECT en, fr FROM site_content WHERE key = 'home' LIMIT 1`,
    sql`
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
        sort_order AS "order"
      FROM gallery_items
      WHERE show_on_home_slideshow = true
      ORDER BY sort_order ASC, created_at DESC
    `,
    sql`SELECT en FROM site_content WHERE key = 'contact' LIMIT 1`,
    sql`
      SELECT
        id,
        id AS "_id",
        title_en,
        title_fr,
        description_en,
        description_fr,
        date,
        end_date AS "endDate",
        category,
        pinned
      FROM events
      WHERE category = 'admissions' AND date >= '2027-01-01'
      ORDER BY date ASC
      LIMIT 3
    `,
  ]);

  const content = contentRows[0];

  return {
    content: content
      ? { en: content.en || {}, fr: content.fr || {} }
      : { en: {}, fr: {} },
    slides: JSON.parse(JSON.stringify(slides)),
    contact: contactRows[0]?.en || null,
    admissionEvents: JSON.parse(JSON.stringify(admissionEvents)),
  };
}

export default async function HomePage() {
  const { content, slides, contact, admissionEvents } = await getData();

  return (
    <HomeContent
      content={content}
      slides={slides}
      contact={contact}
      admissionEvents={admissionEvents}
    />
  );
}