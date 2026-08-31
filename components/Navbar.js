"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "./LanguageProvider";
import LanguageToggle from "./LanguageToggle";

export default function Navbar() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/academics", label: t.nav.academics },
    { href: "/admissions", label: t.nav.admissions },
    { href: "/student-life", label: t.nav.studentLife },
    { href: "/staff", label: t.nav.staff },
    { href: "/parents-corner", label: t.nav.parentsCorner },
  ];

  return (
    <header className="sticky top-0 z-50 bg-navy text-white shadow-md">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="h-10 w-10 rounded-full bg-gold flex items-center justify-center font-display font-bold text-navy">
              CB
            </div>
            <div className="leading-tight">
              <div className="font-display font-semibold text-sm sm:text-base">
                Cambridge Bilingual
              </div>
              <div className="text-[10px] uppercase tracking-wide text-gold-light">
                Nursery &amp; Primary School
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-leaf-light transition-colors">
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <LanguageToggle />
            <Link
              href="/admissions"
              className="bg-leaf hover:bg-leaf-dark text-navy font-semibold text-sm px-4 py-2 rounded-full transition-colors"
            >
              {t.home.applyNow}
            </Link>
          </div>

          <button
            className="lg:hidden p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <span className="block w-6 h-0.5 bg-white mb-1.5" />
            <span className="block w-6 h-0.5 bg-white mb-1.5" />
            <span className="block w-6 h-0.5 bg-white" />
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-white/10 bg-navy-light">
          <nav className="flex flex-col px-4 py-3 gap-3 text-sm font-medium">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-1"
              >
                {l.label}
              </Link>
            ))}
            <div className="flex items-center justify-between pt-2 border-t border-white/10">
              <LanguageToggle />
              <Link
                href="/admissions"
                onClick={() => setOpen(false)}
                className="bg-leaf text-navy font-semibold text-sm px-4 py-2 rounded-full"
              >
                {t.home.applyNow}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
