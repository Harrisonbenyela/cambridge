import { sql } from "@/lib/db";
import AcademicsContent from "@/components/AcademicsContent";

export const revalidate = 0;

export default async function AcademicsPage() {
  const [contentRows, calendarEvents] = await Promise.all([
    sql`SELECT en, fr FROM site_content WHERE key = 'academics' LIMIT 1`,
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
      WHERE category = 'academic_calendar'
      ORDER BY date ASC
    `,
  ]);

  const content = contentRows[0];

  return (
    <AcademicsContent
      content={content ? { en: content.en || {}, fr: content.fr || {} } : { en: {}, fr: {} }}
      calendarEvents={JSON.parse(JSON.stringify(calendarEvents))}
    />
  );
}