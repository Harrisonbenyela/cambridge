import Link from "next/link";
import { dbConnect } from "@/lib/mongodb";
import StaffMember from "@/lib/models/StaffMember";
import GalleryItem from "@/lib/models/GalleryItem";
import Inquiry from "@/lib/models/Inquiry";
import Event from "@/lib/models/Event";

export const revalidate = 0;

async function getStats() {
  await dbConnect();
  const [staffCount, galleryCount, newInquiries, eventCount] = await Promise.all([
    StaffMember.countDocuments(),
    GalleryItem.countDocuments(),
    Inquiry.countDocuments({ status: "new" }),
    Event.countDocuments(),
  ]);
  return { staffCount, galleryCount, newInquiries, eventCount };
}

export default async function DashboardOverviewPage() {
  const stats = await getStats();

  const cards = [
    { label: "Staff members", value: stats.staffCount, href: "/admin/dashboard/staff" },
    { label: "Photos & videos", value: stats.galleryCount, href: "/admin/dashboard/gallery" },
    { label: "New parent messages", value: stats.newInquiries, href: "/admin/dashboard/parents-corner" },
    { label: "Calendar/notification dates", value: stats.eventCount, href: "/admin/dashboard/academics" },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-navy mb-2">Welcome back</h1>
      <p className="text-sm text-navy/60 mb-6">
        Manage everything shown on the public site from here. Changes appear on the live site immediately after saving.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className="bg-white border border-navy/10 rounded-xl p-5 hover:border-leaf transition-colors"
          >
            <div className="text-3xl font-display font-semibold text-navy">{c.value}</div>
            <div className="text-sm text-navy/60 mt-1">{c.label}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
