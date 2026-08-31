"use client";

import BilingualPageEditor from "@/components/admin/BilingualPageEditor";

const schema = [
  { name: "title", label: "Page title", type: "text" },
  { name: "foundedYear", label: "Founded year", type: "text" },
  { name: "decree", label: "Decree number", type: "text" },
  { name: "location", label: "Location", type: "text" },
  { name: "history", label: "School history", type: "textarea", rows: 5 },
  { name: "mission", label: "Our mission", type: "textarea", rows: 3 },
  { name: "vision", label: "Our vision", type: "textarea", rows: 3 },
  { name: "uniqueness", label: "What makes us unique (list)", type: "list" },
];

export default function AboutDashboardPage() {
  return <BilingualPageEditor contentKey="about" title="About page content" schema={schema} />;
}
