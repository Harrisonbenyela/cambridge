import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongodb";
import GalleryItem from "@/lib/models/GalleryItem";

export async function GET(req) {
  await dbConnect();
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const slideshow = searchParams.get("slideshow");

  const query = {};
  if (category) query.category = category;
  if (slideshow === "true") query.showOnHomeSlideshow = true;

  const items = await GalleryItem.find(query).sort({ order: 1, createdAt: -1 }).lean();
  return NextResponse.json(items);
}

export async function POST(req) {
  try {
    const body = await req.json();
    await dbConnect();
    const created = await GalleryItem.create(body);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Could not add media item." },
      { status: 500 }
    );
  }
}
