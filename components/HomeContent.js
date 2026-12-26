"use client";

import Link from "next/link";
import Slideshow from "./Slideshow";
import { useLanguage, pick } from "./LanguageProvider";

export default function HomeContent({ content, slides, contact, admissionEvents }) {
  const { lang, t } = useLanguage();
  const home = pick(content, lang) || {};
  const advantages = home.advantages || [];

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[420px] max-h-[720px]">
        <Slideshow items={slides} lang={lang} />
        <div className="absolute inset-0 flex items-end sm:items-center">
          <div className="mx-auto max-w-7xl px-4 pb-10 sm:pb-0 w-full">
            <div className="max-w-2xl text-cream">
              <span className="inline-block bg-gold text-navy text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full mb-4">
                {t.home.admissionsOpen} 2027/2028
              </span>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold leading-tight drop-shadow">
                Cambridge Bilingual Nursery and Primary School
              </h1>
              <p className="mt-3 text-cream/90 sm:text-lg max-w-xl">
                {home.intro ||
                  "Quality bilingual education for our children — English, French and German, in Nguem Afanayo I, Yaoundé."}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/admissions"
                  className="bg-leaf hover:bg-leaf-dark text-navy font-semibold px-5 py-2.5 rounded-full transition-colors"
                >
                  {t.home.applyNow}
                </Link>
                <a
                  href={`tel:${(contact?.phones?.[0] || "+237677859970").replace(/\s+/g, "")}`}
                  className="border border-cream/60 hover:bg-cream/10 text-cream font-semibold px-5 py-2.5 rounded-full transition-colors"
                >
                  {t.home.callUs}: {contact?.phones?.[0] || "+237 677 859 970"}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admission dates strip */}
      {admissionEvents?.length > 0 && (
        <section className="bg-gold-light/40 border-y border-gold/40">
          <div className="mx-auto max-w-7xl px-4 py-3 flex flex-wrap gap-x-8 gap-y-2 text-sm font-medium text-navy">
            {admissionEvents.map((ev) => (
              <div key={ev._id} className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-forest" />
                {lang === "fr" ? ev.title_fr || ev.title_en : ev.title_en}
                <span className="text-navy/60">
                  —{" "}
                  {new Date(ev.date).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Intro + advantages */}
      <section className="mx-auto max-w-7xl px-4 py-14 grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-gold font-semibold uppercase tracking-wide text-sm">
            {lang === "fr" ? "Bienvenue" : "Welcome"}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold mt-2 text-navy">
            {home.welcomeTitle ||
              (lang === "fr"
                ? "Une éducation de qualité pour nos enfants"
                : "Quality education for our children")}
          </h2>
          <p className="mt-4 text-navy/80 leading-relaxed">
            {home.about ||
              (lang === "fr"
                ? "L'École Maternelle et Primaire Bilingue Cambridge à Nguem Afanayo I, Yaoundé, offre les systèmes éducatifs anglophone et francophone dans un environnement sûr et bienveillant."
                : "Cambridge Bilingual Nursery and Primary School, Nguem Afanayo I, Yaoundé, offers Anglo-Saxon and Francophone systems of education in a safe, nurturing environment.")}
          </p>
          <Link
            href="/about"
            className="inline-block mt-5 text-forest font-semibold hover:text-leaf-dark"
          >
            {t.common.learnMore} →
          </Link>
        </div>

        <div className="bg-forest rounded-2xl p-8 text-cream">
          <h3 className="font-display text-xl font-semibold text-gold-light mb-4">
            {lang === "fr" ? "Nos avantages" : "Our advantages"}
          </h3>
          <ul className="space-y-3">
            {(advantages.length
              ? advantages
              : lang === "fr"
              ? [
                  "Uniformes scolaires gratuits",
                  "Tenues de sport gratuites",
                  "Enseignants qualifiés et expérimentés",
                  "Paiement des frais par tranches",
                  "Cours de langue allemande",
                  "Bus scolaires disponibles",
                ]
              : [
                  "Free uniforms",
                  "Free sport wears",
                  "Experienced, qualified teachers",
                  "Instalment payment of fees",
                  "German language classes",
                  "School bus facilities",
                ]
            ).map((a, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1 w-2 h-2 rounded-full bg-leaf shrink-0" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
