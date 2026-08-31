"use client";

import BilingualPageEditor from "@/components/admin/BilingualPageEditor";
import EventsManager from "@/components/admin/EventsManager";

const schema = [
  { name: "intro", label: "Intro paragraph", type: "textarea", rows: 3 },
  { name: "requirements", label: "Admission requirements (list)", type: "list" },
  {
    name: "process",
    label: "Application process steps",
    type: "repeater",
    emptyItem: { step: "", description: "" },
    fields: [
      { name: "step", label: "Step label (e.g. '1. Visit us')", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
    ],
  },
  { name: "feeNote", label: "Fee note (e.g. early payment discount)", type: "textarea", rows: 2 },
  {
    name: "feeTable",
    label: "Fee table (one row per level)",
    type: "repeater",
    emptyItem: { level: "", registration: "", firstInstalment: "", secondInstalment: "", total: "" },
    fields: [
      { name: "level", label: "Level (e.g. Nursery 1 & 2)", type: "text" },
      { name: "registration", label: "Registration fee", type: "text" },
      { name: "firstInstalment", label: "1st instalment", type: "text" },
      { name: "secondInstalment", label: "2nd instalment", type: "text" },
      { name: "total", label: "Total", type: "text" },
    ],
  },
  {
    name: "faqs",
    label: "Frequently asked questions",
    type: "repeater",
    emptyItem: { q: "", a: "" },
    fields: [
      { name: "q", label: "Question", type: "text" },
      { name: "a", label: "Answer", type: "textarea" },
    ],
  },
];

export default function AdmissionsDashboardPage() {
  return (
    <div>
      <BilingualPageEditor contentKey="admissions" title="Admissions page content" schema={schema} />
      <EventsManager category="admissions" title="Admission dates (registration opens/closes, etc.)" />
    </div>
  );
}
