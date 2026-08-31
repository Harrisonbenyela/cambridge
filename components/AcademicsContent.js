"use client";

import { useLanguage, pick } from "./LanguageProvider";

export default function AcademicsContent({ content, calendarEvents }) {
  const { lang, t } = useLanguage();
  const a = pick(content, lang) || {};
  const isFr = lang === "fr";

  const programs = a.programs?.length
    ? a.programs
    : isFr
    ? [
        { name: "Garderie", description: "Encadrement doux et sécurisé pour les tout-petits." },
        { name: "Toute Petite Section / Prénursery", description: "Premiers apprentissages par le jeu." },
        { name: "Maternelle (Nursery 1 & 2)", description: "Préparation à la lecture, l'écriture et le calcul." },
        { name: "Primaire (CP à CM2 / Class 1–6)", description: "Programme bilingue complet, du CP au CM2." },
      ]
    : [
        { name: "Day Care", description: "Gentle, secure care for our youngest learners." },
        { name: "Pre-Nursery", description: "Early learning through play and discovery." },
        { name: "Nursery 1 & 2", description: "Foundations in reading, writing and numeracy." },
        { name: "Primary (Class 1–6)", description: "Full bilingual curriculum from Class 1 to Class 6." },
      ];

  const subjects = a.subjects?.length
    ? a.subjects
    : isFr
    ? ["Anglais", "Français", "Allemand", "Mathématiques", "Sciences", "Éducation civique et morale", "TIC & littératie numérique", "Sports et arts créatifs"]
    : ["English", "French", "German", "Mathematics", "Science", "Moral & Civic Education", "ICT & Digital Literacy", "Sports & Creative Arts"];

  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <p className="text-gold font-semibold uppercase tracking-wide text-sm">
        {t.nav.academics}
      </p>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold mt-2 text-navy">
        {isFr ? "Nos programmes académiques" : "Our academic programs"}
      </h1>
      <p className="mt-4 text-navy/80 leading-relaxed max-w-3xl">
        {a.intro ||
          (isFr
            ? "Nous suivons les systèmes éducatifs anglophone et francophone, de la garderie au CM2 (Class 6), avec des cours d'allemand dès le plus jeune âge."
            : "We follow both the Anglo-Saxon and Francophone systems of education, from Day Care through Class 6, with German lessons from an early age.")}
      </p>

      {/* Programs */}
      <div className="mt-10 grid sm:grid-cols-2 gap-5">
        {programs.map((p, i) => (
          <div key={i} className="border border-navy/10 rounded-xl p-5 bg-white">
            <h3 className="font-display font-semibold text-navy">{p.name}</h3>
            <p className="text-sm text-navy/70 mt-1">{p.description}</p>
          </div>
        ))}
      </div>

      {/* Subjects */}
      <h2 className="font-display text-2xl font-semibold mt-14 mb-5 text-navy">
        {isFr ? "Matières enseignées" : "Subjects taught"}
      </h2>
      <div className="flex flex-wrap gap-2">
        {subjects.map((s, i) => (
          <span
            key={i}
            className="bg-forest/10 text-forest text-sm font-medium px-3 py-1.5 rounded-full"
          >
            {s}
          </span>
        ))}
      </div>

      {/* Curriculum note */}
      {a.curriculumNote && (
        <div className="mt-10 bg-cream border border-gold/40 rounded-xl p-5">
          <h3 className="font-semibold text-navy mb-1">
            {isFr ? "À propos du programme" : "About the curriculum"}
          </h3>
          <p className="text-sm text-navy/75 whitespace-pre-line">{a.curriculumNote}</p>
        </div>
      )}

      {/* Academic calendar */}
      <h2 className="font-display text-2xl font-semibold mt-14 mb-5 text-navy">
        {isFr ? "Calendrier académique" : "Academic calendar"}
      </h2>
      {calendarEvents?.length ? (
        <ul className="divide-y divide-navy/10 border border-navy/10 rounded-xl overflow-hidden bg-white">
          {calendarEvents.map((ev) => (
            <li key={ev._id} className="flex items-center justify-between px-5 py-3 text-sm">
              <span className="text-navy/85">{isFr ? ev.title_fr || ev.title_en : ev.title_en}</span>
              <span className="text-navy/60 font-medium">
                {new Date(ev.date).toLocaleDateString(isFr ? "fr-FR" : "en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-navy/60">{t.common.noContentYet}</p>
      )}

      {/* Exams & results */}
      <div className="mt-14 grid sm:grid-cols-2 gap-8">
        <div>
          <h2 className="font-display text-xl font-semibold text-navy mb-2">
            {isFr ? "Examens" : "Examinations"}
          </h2>
          <p className="text-sm text-navy/75 whitespace-pre-line">
            {a.examInfo ||
              (isFr
                ? "Les évaluations se déroulent chaque trimestre, avec des bulletins remis aux parents à la fin de chaque période."
                : "Assessments are held each term, with report cards issued to parents at the end of every term.")}
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl font-semibold text-navy mb-2">
            {isFr ? "Résultats" : "Results"}
          </h2>
          <p className="text-sm text-navy/75 whitespace-pre-line">
            {a.resultsNote ||
              (isFr
                ? "Les résultats officiels seront publiés ici et communiqués directement aux parents."
                : "Official results will be posted here and communicated directly to parents.")}
          </p>
        </div>
      </div>
    </div>
  );
}
