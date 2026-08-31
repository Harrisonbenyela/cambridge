import { dbConnect } from "@/lib/mongodb";
import SiteContent from "@/lib/models/SiteContent";
import Event from "@/lib/models/Event";
import GalleryItem from "@/lib/models/GalleryItem";
import StudentLifeContent from "@/components/StudentLifeContent";

export const revalidate = 0;

export default async function StudentLifePage() {
  await dbConnect();
  const [content, events, photos] = await Promise.all([
    SiteContent.findOne({ key: "student-life" }).lean(),
    Event.find({ category: "student_life" }).sort({ date: 1 }).lean(),
    GalleryItem.find({ category: { $in: ["events", "sports"] } })
      .sort({ order: 1, createdAt: -1 })
      .limit(9)
      .lean(),
  ]);

  return (
    <StudentLifeContent
      content={content ? { en: content.en, fr: content.fr } : { en: {}, fr: {} }}
      events={JSON.parse(JSON.stringify(events))}
      photos={JSON.parse(JSON.stringify(photos))}
    />
  );
}
