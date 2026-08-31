import { dbConnect } from "@/lib/mongodb";
import SiteContent from "@/lib/models/SiteContent";
import Event from "@/lib/models/Event";
import ParentsCornerContent from "@/components/ParentsCornerContent";

export const revalidate = 0;

export default async function ParentsCornerPage() {
  await dbConnect();
  const [content, notifications] = await Promise.all([
    SiteContent.findOne({ key: "parents-corner" }).lean(),
    Event.find({ category: "notification" }).sort({ pinned: -1, date: -1 }).lean(),
  ]);

  return (
    <ParentsCornerContent
      content={content ? { en: content.en, fr: content.fr } : { en: {}, fr: {} }}
      notifications={JSON.parse(JSON.stringify(notifications))}
    />
  );
}
