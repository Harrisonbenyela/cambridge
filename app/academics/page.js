import { dbConnect } from "@/lib/mongodb";
import SiteContent from "@/lib/models/SiteContent";
import Event from "@/lib/models/Event";
import AcademicsContent from "@/components/AcademicsContent";

export const revalidate = 0;

export default async function AcademicsPage() {
  await dbConnect();
  const [content, calendarEvents] = await Promise.all([
    SiteContent.findOne({ key: "academics" }).lean(),
    Event.find({ category: "academic_calendar" }).sort({ date: 1 }).lean(),
  ]);

  return (
    <AcademicsContent
      content={content ? { en: content.en, fr: content.fr } : { en: {}, fr: {} }}
      calendarEvents={JSON.parse(JSON.stringify(calendarEvents))}
    />
  );
}
