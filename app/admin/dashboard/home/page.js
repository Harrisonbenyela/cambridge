"use client";

import BilingualPageEditor from "@/components/admin/BilingualPageEditor";

const schema = [
  { name: "welcomeTitle", label: "Welcome section heading", type: "text" },
  { name: "intro", label: "Hero intro (under the main title)", type: "textarea", rows: 3 },
  { name: "about", label: "Short 'about us' paragraph", type: "textarea", rows: 4 },
  { name: "advantages", label: "Our advantages (list)", type: "list" },
];

export default function HomeDashboardPage() {
  return <BilingualPageEditor contentKey="home" title="Home page content" schema={schema} />;
}
