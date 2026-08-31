import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongodb";
import SiteContent from "@/lib/models/SiteContent";

export async function GET(_req, { params }) {
  await dbConnect();
  const doc = await SiteContent.findOne({ key: params.key }).lean();
  return NextResponse.json(doc || { key: params.key, en: {}, fr: {} });
}

export async function PUT(req, { params }) {
  try {
    const body = await req.json();
    await dbConnect();
    const doc = await SiteContent.findOneAndUpdate(
      { key: params.key },
      { $set: { en: body.en || {}, fr: body.fr || {} } },
      { upsert: true, new: true }
    );
    return NextResponse.json(doc);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not save content." }, { status: 500 });
  }
}
