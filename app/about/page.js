import { sql } from "@/lib/db";
import AboutContent from "@/components/AboutContent";

export const revalidate = 0;

export default async function AboutPage() {
  const [contentRows, staffCountRows] = await Promise.all([
    sql`SELECT en, fr FROM site_content WHERE key = 'about' LIMIT 1`,
    sql`SELECT COUNT(*)::int AS count FROM staff_members`,
  ]);

  const content = contentRows[0];
  const staffCount = staffCountRows[0]?.count ?? 0;

  return (
    <AboutContent
      content={content ? { en: content.en || {}, fr: content.fr || {} } : { en: {}, fr: {} }}
      staffCount={staffCount}
    />
  );
}
