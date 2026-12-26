"use client";

import Link from "next/link";
import { useLanguage, pick } from "./LanguageProvider";

export default function AdmissionsContent({ content, admissionEvents }) {
  const { lang, t } = useLanguage();
  const a = pick(content, lang) || {};
  const isFr = lang === "fr";

  const requirements = a.requirements?.length
    ? a.requirements
    : isFr
    ? [
        "Acte de naissance de l'enfant",
        "4 photos d'identité de l'enfant",
        "Carnet de vaccination / certificat médical",
        "Bulletins de l'année précédente (si applicable)",
        "Photocopie de la CNI des parents/tuteurs",
      ]
    : [
        "Child's birth certificate",
        "4 passport photographs of the child",
        "Vaccination card / medical certificate",
        "Previous school report cards (if applicable)",
        "Photocopy of parents'/guardians' ID card",
      ];

  const process = a.process?.length
    ? a.process
    : isFr
    ? [
        { step: "1. Visite ou contact", description: "Appelez l'école ou visitez le campus à Nguem Afanayo I." },
        { step: "2. Dépôt du dossier", description: "Soumettez les documents requis au secrétariat." },
        { step: "3. Paiement", description: "Réglez les frais d'inscription (par tranches possible)." },
        { step: "4. Confirmation", description: "Recevez la confirmation de la place de votre enfant." },
      ]
    : [
        { step: "1. Visit or contact us", description: "Call the school or visit the campus in Nguem Afanayo I." },
        { step: "2. Submit documents", description: "Submit the required documents at the school office." },
        { step: "3. Pay fees", description: "Pay the registration fee (instalments available)." },
        { step: "4. Confirmation", description: "Receive confirmation of your child's place." },
      ];

  const feeTable = a.feeTable?.length
    ? a.feeTable
    : [
        { level: "Day Care", registration: "30,000F", firstInstalment: "45,000F", secondInstalment: "30,000F", total: "75,000F" },
        { level: "Pre-Nursery", registration: "18,000F", firstInstalment: "40,000F", secondInstalment: "20,000F", total: "60,000F" },
        { level: "Nursery 1 & 2", registration: "17,000F", firstInstalment: "40,000F", secondInstalment: "25,000F", total: "65,000F" },
        { level: "Class 1 – 5", registration: "17,000F", firstInstalment: "40,000F", secondInstalment: "25,000F", total: "65,000F" },
        { level: "Class 6", registration: "20,000F", firstInstalment: "40,000F", secondInstalment: "40,000F", total: "80,000F" },
      ];

  const faqs = a.faqs?.length
    ? a.faqs
    : isFr
    ? [
        { q: "Les uniformes sont-ils inclus ?", a: "Oui, les uniformes et tenues de sport sont offerts gratuitement." },
        { q: "Le bus scolaire est-il disponible ?", a: "Oui, un service de bus sûr et fiable est disponible." },
        { q: "Puis-je payer les frais en plusieurs fois ?", a: "Oui, les frais peuvent être payés par tranches." },
      ]
    : [
        { q: "Are uniforms included?", a: "Yes, uniforms and sportswear are provided free of charge." },
        { q: "Is a school bus available?", a: "Yes, safe and reliable school bus transportation is available." },
        { q: "Can I pay fees in instalments?", a: "Yes, fees can be paid in instalments across the school year." },
      ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <p className="text-gold font-semibold uppercase tracking-wide text-sm">{t.nav.admissions}</p>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold mt-2 text-navy">
        {isFr ? "Admissions 2027/2028" : "Admissions for 2027/2028"}
      </h1>
      <p className="mt-4 text-navy/80 max-w-3xl">
        {a.intro ||
          (isFr
            ? "Les inscriptions sont ouvertes de la garderie au CM2 (Class 6). Contactez-nous dès aujourd'hui pour réserver la place de votre enfant."
            : "Admissions are open from Day Care to Class 6. Contact us today to secure your child's place.")}
      </p>

      {admissionEvents?.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-4">
          {admissionEvents.map((ev) => (
            <div key={ev._id} className="bg-forest text-cream rounded-xl px-5 py-3 text-sm">
              <div className="font-semibold">{isFr ? ev.title_fr || ev.title_en : ev.title_en}</div>
              <div className="text-cream/80">
                {new Date(ev.date).toLocaleDateString(isFr ? "fr-FR" : "en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Requirements */}
      <h2 className="font-display text-2xl font-semibold mt-14 mb-5 text-navy">
        {isFr ? "Documents requis" : "Admission requirements"}
      </h2>
      <ul className="grid sm:grid-cols-2 gap-3">
        {requirements.map((r, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-navy/85 bg-white border border-navy/10 rounded-lg p-3">
            <span className="mt-1 w-2 h-2 rounded-full bg-leaf shrink-0" />
            {r}
          </li>
        ))}
      </ul>

      {/* Process */}
      <h2 className="font-display text-2xl font-semibold mt-14 mb-5 text-navy">
        {isFr ? "Processus d'inscription" : "Application process"}
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {process.map((p, i) => (
          <div key={i} className="bg-navy text-cream rounded-xl p-5">
            <div className="font-display font-semibold text-gold-light">{p.step}</div>
            <p className="text-sm text-cream/85 mt-1">{p.description}</p>
          </div>
        ))}
      </div>

      {/* Fees */}
      <h2 className="font-display text-2xl font-semibold mt-14 mb-2 text-navy">
        {isFr ? "Frais de scolarité" : "Fees & tuition"}
      </h2>
      <p className="text-sm text-navy/60 mb-5">
        {a.feeNote ||
          (isFr
            ? "Le parent qui règle la totalité des frais à l'inscription bénéficie d'une réduction de 2 500 F CFA."
            : "Parents who pay the full fees at registration receive a 2,500 FCFA reduction.")}
      </p>
      <div className="overflow-x-auto rounded-xl border border-navy/10">
        <table className="w-full text-sm bg-white">
          <thead className="bg-forest text-cream text-left">
            <tr>
              <th className="px-4 py-3">{isFr ? "Niveau" : "Level"}</th>
              <th className="px-4 py-3">{isFr ? "Inscription" : "Registration"}</th>
              <th className="px-4 py-3">{isFr ? "1er versement" : "1st Instalment"}</th>
              <th className="px-4 py-3">{isFr ? "2e versement" : "2nd Instalment"}</th>
              <th className="px-4 py-3">Total</th>
            </tr>
          </thead>
          <tbody>
            {feeTable.map((row, i) => (
              <tr key={i} className={i % 2 ? "bg-cream/60" : ""}>
                <td className="px-4 py-3 font-medium text-navy">{row.level}</td>
                <td className="px-4 py-3">{row.registration}</td>
                <td className="px-4 py-3">{row.firstInstalment}</td>
                <td className="px-4 py-3">{row.secondInstalment}</td>
                <td className="px-4 py-3 font-semibold">{row.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* FAQs */}
      <h2 className="font-display text-2xl font-semibold mt-14 mb-5 text-navy">FAQs</h2>
      <div className="space-y-3">
        {faqs.map((f, i) => (
          <details key={i} className="bg-white border border-navy/10 rounded-xl p-4 group">
            <summary className="font-medium text-navy cursor-pointer list-none flex justify-between items-center">
              {f.q}
              <span className="text-forest group-open:rotate-45 transition-transform">+</span>
            </summary>
            <p className="text-sm text-navy/70 mt-2">{f.a}</p>
          </details>
        ))}
      </div>

      <div className="mt-14 bg-gold-light/40 border border-gold/50 rounded-2xl p-7 text-center">
        <h3 className="font-display text-xl font-semibold text-navy">
          {isFr ? "Prêt à inscrire votre enfant ?" : "Ready to enrol your child?"}
        </h3>
        <Link
          href="/parents-corner"
          className="inline-block mt-4 bg-leaf hover:bg-leaf-dark text-navy font-semibold px-6 py-2.5 rounded-full transition-colors"
        >
          {isFr ? "Contactez-nous" : "Get in touch"}
        </Link>
      </div>
    </div>
  );
}
