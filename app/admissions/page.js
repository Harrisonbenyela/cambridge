import { sql } from "@/lib/db";
import AdmissionsContent from "@/components/AdmissionsContent";

export const revalidate = 0;

export default async function AdmissionsPage() {
  const [contentRows, admissionEvents] = await Promise.all([
    sql`SELECT en, fr FROM site_content WHERE key = 'admissions' LIMIT 1`,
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
      WHERE category = 'admissions'
      ORDER BY date ASC
    `,
  ]);

  const content = contentRows[0];

  return (
    <AdmissionsContent
      content={content ? { en: content.en || {}, fr: content.fr || {} } : { en: {}, fr: {} }}
      admissionEvents={JSON.parse(JSON.stringify(admissionEvents))}
    />
  );
}
