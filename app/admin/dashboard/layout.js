"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const NAV = [
  { href: "/admin/dashboard", label: "Overview", exact: true },
  { href: "/admin/dashboard/home", label: "Home page" },
  { href: "/admin/dashboard/about", label: "About page" },
  { href: "/admin/dashboard/academics", label: "Academics" },
  { href: "/admin/dashboard/admissions", label: "Admissions" },
  { href: "/admin/dashboard/student-life", label: "Student life" },
  { href: "/admin/dashboard/staff", label: "Staff directory" },
  { href: "/admin/dashboard/gallery", label: "Photos & videos" },
  { href: "/admin/dashboard/parents-corner", label: "Parents' corner" },
];

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 grid lg:grid-cols-[220px_1fr] gap-8">
      <aside className="lg:sticky lg:top-20 self-start">
        <div className="font-display font-semibold text-navy mb-4">Admin panel</div>
        <nav className="flex lg:flex-col gap-1 flex-wrap text-sm">
          {NAV.map((item) => {
            const active = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 rounded-lg transition-colors ${
                  active ? "bg-navy text-white" : "text-navy/70 hover:bg-navy/5"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <button
            onClick={handleLogout}
            className="px-3 py-2 rounded-lg text-left text-sm text-red-600 hover:bg-red-50 mt-2"
          >
            Log out
          </button>
        </nav>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
