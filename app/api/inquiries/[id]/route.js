import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

const ALLOWED_STATUSES = new Set(["new", "read"]);

export async function PATCH(req, { params }) {
  try {
    const { id } = await params;
    const inquiryId = Number(id);
    if (!Number.isInteger(inquiryId) || inquiryId <= 0) {
      return NextResponse.json({ error: "Invalid ID." }, { status: 400 });
    }

    const body = await req.json().catch(() => ({}));
    const status = ALLOWED_STATUSES.has(body.status) ? body.status : "read";

    const rows = await sql`
      UPDATE inquiries
      SET status = ${status}, updated_at = now()
      WHERE id = ${inquiryId}
      RETURNING
        id,
        id AS "_id",
        parent_name AS "parentName",
        phone,
        email,
        child_class AS "childClass",
        type,
        message,
        status,
        created_at AS "createdAt"
    `;

    if (!rows[0]) {
      return NextResponse.json({ error: "Not found." }, { status: 404 });
    }
    return NextResponse.json(rows[0]);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not update." }, { status: 500 });
  }
}

export async function DELETE(_req, { params }) {
  try {
    const { id } = await params;
    const inquiryId = Number(id);
    if (!Number.isInteger(inquiryId) || inquiryId <= 0) {
      return NextResponse.json({ error: "Invalid ID." }, { status: 400 });
    }
    await sql`DELETE FROM inquiries WHERE id = ${inquiryId}`;
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not delete." }, { status: 500 });
  }
}