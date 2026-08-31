import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongodb";
import Inquiry from "@/lib/models/Inquiry";

export async function GET() {
  await dbConnect();
  const inquiries = await Inquiry.find().sort({ createdAt: -1 }).lean();
  return NextResponse.json(inquiries);
}

export async function POST(req) {
  try {
    const body = await req.json();
    if (!body.parentName || !body.message) {
      return NextResponse.json(
        { error: "Name and message are required." },
        { status: 400 }
      );
    }
    await dbConnect();
    const created = await Inquiry.create(body);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Could not submit your message." },
      { status: 500 }
    );
  }
}
