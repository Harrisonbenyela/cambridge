"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";

export default function Footer({ contact }) {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const phones = contact?.phones || ["+237 677 859 970", "+237 6 95 71 93 02"];
  const emails = contact?.emails || ["https://www.cambridgebilingial-iynde.com"];
  const address = contact?.address || "Nguem Afanayo I, Yaoundé, Cameroon";

  return (
    <footer className="bg-forest text-cream mt-16">
      <div className="mx-auto max-w-7xl px-4 py-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="font-display font-semibold text-lg text-gold-light">
            Cambridge Bilingual
          </div>
          <p className="text-sm mt-2 text-cream/80">{t.footer.tagline}</p>
        </div>

        <div>
          <div className="font-semibold text-gold-light mb-2 text-sm uppercase tracking-wide">
            {t.footer.quickLinks}
          </div>
          <ul className="space-y-1 text-sm text-cream/80">
            <li><Link href="/about" className="hover:text-white">{t.nav.about}</Link></li>
            <li><Link href="/admissions" className="hover:text-white">{t.nav.admissions}</Link></li>
            <li><Link href="/academics" className="hover:text-white">{t.nav.academics}</Link></li>
            <li><Link href="/parents-corner" className="hover:text-white">{t.nav.parentsCorner}</Link></li>
          </ul>
        </div>

        <div>
          <div className="font-semibold text-gold-light mb-2 text-sm uppercase tracking-wide">
            {t.footer.contact}
          </div>
          <ul className="space-y-1 text-sm text-cream/80">
            {phones.map((p) => (
              <li key={p}>
                <a href={`tel:${p.replace(/\s+/g, "")}`} className="hover:text-white">{p}</a>
              </li>
            ))}
            {emails.map((e) => (
              <li key={e}>
                <a href={`mailto:${e}`} className="hover:text-white">{e}</a>
              </li>
            ))}
            <li>{address}</li>
          </ul>
        </div>

        <div>
          <div className="font-semibold text-gold-light mb-2 text-sm uppercase tracking-wide">
            {t.nav.admin}
          </div>
          <Link href="/admin/login" className="text-sm text-cream/80 hover:text-white">
            Staff &amp; admin login →
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-cream/60">
        © {year} Cambridge Bilingual Nursery and Primary School. {t.footer.rights}
      </div>
    </footer>
  );
}
