import { dbConnect } from "@/lib/mongodb";
import SiteContent from "@/lib/models/SiteContent";
import GalleryItem from "@/lib/models/GalleryItem";
import Event from "@/lib/models/Event";
import HomeContent from "@/components/HomeContent";

export const revalidate = 0; // always fetch fresh content edited from the admin panel

async function getData() {
  await dbConnect();
  const [content, slides, contactDoc, admissionEvents] = await Promise.all([
    SiteContent.findOne({ key: "home" }).lean(),
    GalleryItem.find({ showOnHomeSlideshow: true }).sort({ order: 1 }).lean(),
    SiteContent.findOne({ key: "contact" }).lean(),
    Event.find({ category: "admissions", date: { $gte: new Date("2026-01-01") } })
      .sort({ date: 1 })
      .limit(3)
      .lean(),
  ]);

  return {
    content: content
      ? { en: content.en, fr: content.fr }
      : { en: {}, fr: {} },
    slides: JSON.parse(JSON.stringify(slides)),
    contact: contactDoc?.en || null,
    admissionEvents: JSON.parse(JSON.stringify(admissionEvents)),
  };
}

export default async function HomePage() {
  const { content, slides, contact, admissionEvents } = await getData();

  return (
    <HomeContent
      content={content}
      slides={slides}
      contact={contact}
      admissionEvents={admissionEvents}
    />
  );
}
