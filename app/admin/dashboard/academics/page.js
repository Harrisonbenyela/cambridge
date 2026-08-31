"use client";

import BilingualPageEditor from "@/components/admin/BilingualPageEditor";
import EventsManager from "@/components/admin/EventsManager";

const schema = [
  { name: "intro", label: "Intro paragraph", type: "textarea", rows: 3 },
  {
    name: "programs",
    label: "Programs offered",
    type: "repeater",
    emptyItem: { name: "", description: "" },
    fields: [
      { name: "name", label: "Program name", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
    ],
  },
  { name: "subjects", label: "Subjects taught (list)", type: "list" },
  { name: "curriculumNote", label: "Curriculum note", type: "textarea", rows: 3 },
  { name: "examInfo", label: "Examination information", type: "textarea", rows: 3 },
  { name: "resultsNote", label: "Results note", type: "textarea", rows: 3 },
];

export default function AcademicsDashboardPage() {
  return (
    <div>
      <BilingualPageEditor contentKey="academics" title="Academics page content" schema={schema} />
      <EventsManager category="academic_calendar" title="Academic calendar dates" />
    </div>
  );
}
