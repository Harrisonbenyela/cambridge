import { dbConnect } from "@/lib/mongodb";
import StaffMember from "@/lib/models/StaffMember";
import StaffContent from "@/components/StaffContent";

export const revalidate = 0;

export default async function StaffPage() {
  await dbConnect();
  const staff = await StaffMember.find().sort({ category: 1, order: 1 }).lean();
  return <StaffContent staff={JSON.parse(JSON.stringify(staff))} />;
}
