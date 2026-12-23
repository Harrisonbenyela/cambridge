import { sql } from "@/lib/db";
import StaffContent from "@/components/StaffContent";

export const revalidate = 0;

export default async function StaffPage() {
  const staff = await sql`
    SELECT
      id,
      id AS "_id",
      name,
      category,
      role_en,
      role_fr,
      bio_en,
      bio_fr,
      photo_url AS "photoUrl",
      sort_order AS "order"
    FROM staff_members
    ORDER BY category ASC, sort_order ASC, id ASC
  `;
  return <StaffContent staff={JSON.parse(JSON.stringify(staff))} />;
}