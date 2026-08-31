import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongodb";
import Event from "@/lib/models/Event";

export async function GET(req) {
  await dbConnect();
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const query = category ? { category } : {};
  const events = await Event.find(query).sort({ date: 1 }).lean();
  return NextResponse.json(events);
}

export async function POST(req) {
  try {
    const body = await req.json();
    await dbConnect();
    const created = await Event.create(body);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not create event." }, { status: 500 });
  }
}
