"use client";

import BilingualPageEditor from "@/components/admin/BilingualPageEditor";
import EventsManager from "@/components/admin/EventsManager";
import InquiriesInbox from "@/components/admin/InquiriesInbox";

const schema = [
  { name: "intro", label: "Intro paragraph", type: "textarea", rows: 3 },
  { name: "policies", label: "School policies (list)", type: "list" },
  { name: "feePaymentInfo", label: "Fee payment information", type: "textarea", rows: 4 },
];

export default function ParentsCornerDashboardPage() {
  return (
    <div>
      <BilingualPageEditor contentKey="parents-corner" title="Parents' corner content" schema={schema} />
      <EventsManager category="notification" title="Notifications & important dates" showPinned />
      <InquiriesInbox />
    </div>
  );
}
