import { sql } from "@/lib/db";
import StudentLifeContent from "@/components/StudentLifeContent";

export const revalidate = 0;

export default async function StudentLifePage() {
  const [contentRows, events, photos] = await Promise.all([
    sql`SELECT en, fr FROM site_content WHERE key = 'student-life' LIMIT 1`,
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
      WHERE category = 'student_life'
      ORDER BY date ASC
    `,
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
        sort_order AS "order",
        created_at AS "createdAt"
      FROM gallery_items
      WHERE category IN ('events', 'sports')
      ORDER BY sort_order ASC, created_at DESC
      LIMIT 9
    `,
  ]);

  const content = contentRows[0];

  return (
    <StudentLifeContent
      content={content ? { en: content.en || {}, fr: content.fr || {} } : { en: {}, fr: {} }}
      events={JSON.parse(JSON.stringify(events))}
      photos={JSON.parse(JSON.stringify(photos))}
    />
  );
}