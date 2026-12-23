import { sql } from "@/lib/db";
import ParentsCornerContent from "@/components/ParentsCornerContent";

export const revalidate = 0;

export default async function ParentsCornerPage() {
  const [contentRows, notifications] = await Promise.all([
    sql`SELECT en, fr FROM site_content WHERE key = 'parents-corner' LIMIT 1`,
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
      WHERE category = 'notification'
      ORDER BY pinned DESC, date DESC
    `,
  ]);

  const content = contentRows[0];

  return (
    <ParentsCornerContent
      content={content ? { en: content.en || {}, fr: content.fr || {} } : { en: {}, fr: {} }}
      notifications={JSON.parse(JSON.stringify(notifications))}
    />
  );
}