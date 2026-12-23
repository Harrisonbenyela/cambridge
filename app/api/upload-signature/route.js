import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";

export async function POST(req) {
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    return NextResponse.json(
      { error: "Cloudinary credentials are not configured." },
      { status: 500 }
    );
  }

  cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET,
  });

  try {
    const { folder = "cambridge-school" } = await req.json().catch(() => ({}));
    const timestamp = Math.round(Date.now() / 1000);

    const safeFolder = String(folder).replace(/[^a-zA-Z0-9/_-]/g, "") || "cambridge-school";
    const paramsToSign = { timestamp, folder: safeFolder };
    const signature = cloudinary.utils.api_sign_request(
      paramsToSign,
      CLOUDINARY_API_SECRET
    );

    return NextResponse.json({
      signature,
      timestamp,
      folder: safeFolder,
      cloudName: CLOUDINARY_CLOUD_NAME,
      apiKey: CLOUDINARY_API_KEY,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Could not create upload signature." },
      { status: 500 }
    );
  }
}