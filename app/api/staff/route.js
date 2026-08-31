import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongodb";
import StaffMember from "@/lib/models/StaffMember";

export async function GET() {
  await dbConnect();
  const staff = await StaffMember.find().sort({ category: 1, order: 1 }).lean();
  return NextResponse.json(staff);
}

export async function POST(req) {
  try {
    const body = await req.json();
    await dbConnect();
    const created = await StaffMember.create(body);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Could not create staff member." },
      { status: 500 }
    );
  }
}
