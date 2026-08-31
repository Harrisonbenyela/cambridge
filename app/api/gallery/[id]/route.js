import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongodb";
import GalleryItem from "@/lib/models/GalleryItem";

export async function PUT(req, { params }) {
  try {
    const body = await req.json();
    await dbConnect();
    const updated = await GalleryItem.findByIdAndUpdate(params.id, body, {
      new: true,
    });
    return NextResponse.json(updated);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not update." }, { status: 500 });
  }
}

export async function DELETE(_req, { params }) {
  try {
    await dbConnect();
    await GalleryItem.findByIdAndDelete(params.id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not delete." }, { status: 500 });
  }
}
