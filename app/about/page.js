import { dbConnect } from "@/lib/mongodb";
import SiteContent from "@/lib/models/SiteContent";
import StaffMember from "@/lib/models/StaffMember";
import AboutContent from "@/components/AboutContent";

export const revalidate = 0;

export default async function AboutPage() {
  await dbConnect();
  const [content, staffCount] = await Promise.all([
    SiteContent.findOne({ key: "about" }).lean(),
    StaffMember.countDocuments(),
  ]);

  return (
    <AboutContent
      content={content ? { en: content.en, fr: content.fr } : { en: {}, fr: {} }}
      staffCount={staffCount}
    />
  );
}
