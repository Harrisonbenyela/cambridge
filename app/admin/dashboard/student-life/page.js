"use client";

import BilingualPageEditor from "@/components/admin/BilingualPageEditor";
import EventsManager from "@/components/admin/EventsManager";

const schema = [
  { name: "intro", label: "Intro paragraph", type: "textarea", rows: 3 },
  {
    name: "clubs",
    label: "Clubs",
    type: "repeater",
    emptyItem: { name: "", description: "" },
    fields: [
      { name: "name", label: "Club name", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
    ],
  },
  { name: "sports", label: "Sporting activities (list)", type: "list" },
  { name: "councilNote", label: "Student council note", type: "textarea", rows: 3 },
  {
    name: "roles",
    label: "Student roles / responsibilities",
    type: "repeater",
    emptyItem: { title: "", description: "" },
    fields: [
      { name: "title", label: "Role title", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
    ],
  },
];

export default function StudentLifeDashboardPage() {
  return (
    <div>
      <BilingualPageEditor contentKey="student-life" title="Student life page content" schema={schema} />
      <EventsManager category="student_life" title="Student life events" />
    </div>
  );
}
