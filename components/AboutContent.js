"use client";

import { useLanguage, pick } from "./LanguageProvider";

export default function AboutContent({ content, staffCount }) {
  const { lang } = useLanguage();
  const about = pick(content, lang) || {};
  const uniqueness = about.uniqueness || [];
  const isFr = lang === "fr";

  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <p className="text-gold font-semibold uppercase tracking-wide text-sm">
        {isFr ? "À propos de nous" : "About us"}
      </p>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold mt-2 text-navy">
        {about.title ||
          (isFr
            ? "École Maternelle et Primaire Bilingue Cambridge"
            : "Cambridge Bilingual Nursery and Primary School")}
      </h1>

      <div className="mt-6 flex flex-wrap gap-6 text-sm text-navy/70">
        <div>
          <span className="font-semibold text-forest">
            {isFr ? "Créée en" : "Established"}:
          </span>{" "}
          {about.foundedYear || "2025"}
        </div>
        <div>
          <span className="font-semibold text-forest">
            {isFr ? "Décret" : "Decree"}:
          </span>{" "}
          {about.decree || "N° 787/1417/PM/A/MINEDUB/SG/DSEPB/SDAAP"}
        </div>
        <div>
          <span className="font-semibold text-forest">
            {isFr ? "Localisation" : "Location"}:
          </span>{" "}
          {about.location || "Nguem Afanayo I, Yaoundé"}
        </div>
      </div>

      <p className="mt-8 text-navy/85 leading-relaxed whitespace-pre-line">
        {about.history ||
          (isFr
            ? "Fondée pour offrir une éducation de qualité, accessible et bilingue aux enfants de Yaoundé, notre école combine les systèmes éducatifs anglophone et francophone dans un cadre discipliné et bienveillant."
            : "Founded to offer quality, accessible, bilingual education to children in Yaoundé, our school combines the Anglo-Saxon and Francophone systems of education within a disciplined, nurturing environment.")}
      </p>

      <div className="mt-10 grid sm:grid-cols-2 gap-8">
        <div className="bg-forest text-cream rounded-2xl p-7">
          <h2 className="font-display font-semibold text-lg text-gold-light">
            {isFr ? "Notre mission" : "Our mission"}
          </h2>
          <p className="mt-2 text-cream/90 text-sm leading-relaxed">
            {about.mission ||
              (isFr
                ? "Offrir une éducation de qualité qui prépare chaque enfant à réussir avec discipline et créativité."
                : "To provide quality education that prepares every child to succeed with discipline and creativity.")}
          </p>
        </div>
        <div className="bg-navy text-cream rounded-2xl p-7">
          <h2 className="font-display font-semibold text-lg text-gold-light">
            {isFr ? "Notre vision" : "Our vision"}
          </h2>
          <p className="mt-2 text-cream/90 text-sm leading-relaxed">
            {about.vision ||
              (isFr
                ? "Devenir une école de référence pour l'excellence bilingue au Cameroun."
                : "To become a reference school for bilingual excellence in Cameroon.")}
          </p>
        </div>
      </div>

      <h2 className="font-display text-2xl font-semibold mt-14 mb-6 text-navy">
        {isFr ? "Ce qui nous distingue" : "What makes us unique"}
      </h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {(uniqueness.length
          ? uniqueness
          : isFr
          ? [
              "Systèmes éducatifs anglophone et francophone",
              "Cours de langue allemande",
              "Uniformes et tenues de sport gratuits",
              "Paiement des frais de scolarité par tranches",
              "Bus scolaires disponibles",
              "Personnel qualifié et expérimenté",
            ]
          : [
              "Anglo-Saxon and Francophone systems of education",
              "German language classes",
              "Free uniforms and sport wear",
              "Flexible instalment fee payment",
              "School bus facilities",
              "Qualified, experienced staff",
            ]
        ).map((point, i) => (
          <div
            key={i}
            className="flex items-start gap-3 bg-white rounded-xl p-4 border border-navy/10"
          >
            <span className="mt-1 w-2 h-2 rounded-full bg-leaf shrink-0" />
            <span className="text-sm text-navy/85">{point}</span>
          </div>
        ))}
      </div>

      {staffCount > 0 && (
        <p className="mt-10 text-sm text-navy/60">
          {isFr
            ? `Notre équipe compte aujourd'hui ${staffCount} membres dévoués.`
            : `Our team today includes ${staffCount} dedicated staff members.`}
        </p>
      )}
    </div>
  );
}
