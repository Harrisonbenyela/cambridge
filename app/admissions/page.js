import { dbConnect } from "@/lib/mongodb";
import SiteContent from "@/lib/models/SiteContent";
import Event from "@/lib/models/Event";
import AdmissionsContent from "@/components/AdmissionsContent";

export const revalidate = 0;

export default async function AdmissionsPage() {
  await dbConnect();
  const [content, admissionEvents] = await Promise.all([
    SiteContent.findOne({ key: "admissions" }).lean(),
    Event.find({ category: "admissions" }).sort({ date: 1 }).lean(),
  ]);

  return (
    <AdmissionsContent
      content={content ? { en: content.en, fr: content.fr } : { en: {}, fr: {} }}
      admissionEvents={JSON.parse(JSON.stringify(admissionEvents))}
    />
  );
}
