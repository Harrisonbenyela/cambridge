"use client";

import { useLanguage } from "./LanguageProvider";

const CATEGORY_ORDER = ["founder", "department_head", "teacher", "admin"];
const CATEGORY_LABELS = {
  en: {
    founder: "Founder",
    department_head: "Department Heads",
    teacher: "Teachers",
    admin: "Administrative Staff",
  },
  fr: {
    founder: "Fondateur",
    department_head: "Chefs de département",
    teacher: "Enseignants",
    admin: "Personnel administratif",
  },
};

function StaffCard({ member, lang }) {
  const role = lang === "fr" ? member.role_fr || member.role_en : member.role_en;
  const bio = lang === "fr" ? member.bio_fr || member.bio_en : member.bio_en;

  return (
    <div className="bg-white border border-navy/10 rounded-xl overflow-hidden">
      <div className="aspect-[4/3] bg-navy/5">
        {member.photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={member.photoUrl} alt={member.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-navy/30 font-display text-3xl">
            {member.name?.[0] || "?"}
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-navy">{member.name}</h3>
        {role && <p className="text-sm text-forest font-medium">{role}</p>}
        {bio && <p className="text-sm text-navy/70 mt-2 leading-relaxed">{bio}</p>}
      </div>
    </div>
  );
}

export default function StaffContent({ staff }) {
  const { lang, t } = useLanguage();
  const isFr = lang === "fr";
  const labels = CATEGORY_LABELS[lang];

  const grouped = CATEGORY_ORDER.map((cat) => ({
    cat,
    label: labels[cat],
    members: staff.filter((m) => m.category === cat),
  })).filter((g) => g.members.length > 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <p className="text-gold font-semibold uppercase tracking-wide text-sm">{t.nav.staff}</p>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold mt-2 text-navy">
        {isFr ? "Notre équipe" : "Meet our team"}
      </h1>
      <p className="mt-4 text-navy/80 max-w-3xl">
        {isFr
          ? "Une équipe qualifiée et dévouée, engagée pour la réussite de chaque enfant."
          : "A qualified, dedicated team committed to every child's success."}
      </p>

      {grouped.length === 0 && (
        <p className="mt-10 text-sm text-navy/60">{t.common.noContentYet}</p>
      )}

      {grouped.map((g) => (
        <div key={g.cat} className="mt-12">
          <h2 className="font-display text-2xl font-semibold mb-5 text-navy">{g.label}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {g.members.map((m) => (
              <StaffCard key={m._id} member={m} lang={lang} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
