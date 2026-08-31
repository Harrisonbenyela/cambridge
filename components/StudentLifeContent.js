"use client";

import { useLanguage, pick } from "./LanguageProvider";

export default function StudentLifeContent({ content, events, photos }) {
  const { lang, t } = useLanguage();
  const s = pick(content, lang) || {};
  const isFr = lang === "fr";

  const clubs = s.clubs?.length
    ? s.clubs
    : isFr
    ? [
        { name: "Club de lecture", description: "Encourager l'amour de la lecture chez les élèves." },
        { name: "Club de langues", description: "Pratique de l'anglais, du français et de l'allemand." },
        { name: "Club d'arts créatifs", description: "Dessin, musique et activités créatives." },
      ]
    : [
        { name: "Reading Club", description: "Encouraging a love of reading among pupils." },
        { name: "Languages Club", description: "Practising English, French and German together." },
        { name: "Creative Arts Club", description: "Drawing, music and creative activities." },
      ];

  const sports = s.sports?.length
    ? s.sports
    : isFr
    ? ["Football", "Athlétisme", "Jeux traditionnels", "Éducation physique"]
    : ["Football", "Athletics", "Traditional games", "Physical education"];

  const roles = s.roles?.length
    ? s.roles
    : isFr
    ? [
        { title: "Chef d'école", description: "Représente les élèves auprès de l'administration." },
        { title: "Préfets de classe", description: "Assurent la discipline et l'ordre dans chaque classe." },
      ]
    : [
        { title: "Head Pupil", description: "Represents the pupils to the school administration." },
        { title: "Class Prefects", description: "Maintain discipline and order within each class." },
      ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <p className="text-gold font-semibold uppercase tracking-wide text-sm">{t.nav.studentLife}</p>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold mt-2 text-navy">
        {isFr ? "La vie de nos élèves" : "Life at Cambridge Bilingual"}
      </h1>
      <p className="mt-4 text-navy/80 max-w-3xl">
        {s.intro ||
          (isFr
            ? "Au-delà de la salle de classe, nos élèves grandissent à travers les clubs, le sport, les événements et des responsabilités qui bâtissent leur caractère."
            : "Beyond the classroom, our pupils grow through clubs, sport, events, and responsibilities that build character.")}
      </p>

      {/* Clubs */}
      <h2 className="font-display text-2xl font-semibold mt-14 mb-5 text-navy">
        {isFr ? "Clubs" : "Clubs"}
      </h2>
      <div className="grid sm:grid-cols-3 gap-4">
        {clubs.map((c, i) => (
          <div key={i} className="bg-white border border-navy/10 rounded-xl p-5">
            <h3 className="font-semibold text-navy">{c.name}</h3>
            <p className="text-sm text-navy/70 mt-1">{c.description}</p>
          </div>
        ))}
      </div>

      {/* Sports */}
      <h2 className="font-display text-2xl font-semibold mt-14 mb-5 text-navy">
        {isFr ? "Activités sportives" : "Sporting activities"}
      </h2>
      <div className="flex flex-wrap gap-2">
        {sports.map((sp, i) => (
          <span key={i} className="bg-leaf/15 text-leaf-dark text-sm font-medium px-3 py-1.5 rounded-full">
            {sp}
          </span>
        ))}
      </div>

      {/* Student council / roles */}
      <h2 className="font-display text-2xl font-semibold mt-14 mb-2 text-navy">
        {isFr ? "Conseil des élèves" : "Student council"}
      </h2>
      <p className="text-sm text-navy/70 max-w-3xl mb-5">
        {s.councilNote ||
          (isFr
            ? "Le conseil des élèves donne une voix à nos apprenants et les prépare au leadership."
            : "Our student council gives learners a voice and prepares them for leadership.")}
      </p>
      <div className="grid sm:grid-cols-2 gap-4">
        {roles.map((r, i) => (
          <div key={i} className="bg-forest text-cream rounded-xl p-5">
            <div className="font-semibold text-gold-light">{r.title}</div>
            <p className="text-sm text-cream/85 mt-1">{r.description}</p>
          </div>
        ))}
      </div>

      {/* Events */}
      <h2 className="font-display text-2xl font-semibold mt-14 mb-5 text-navy">
        {isFr ? "Événements" : "Events"}
      </h2>
      {events?.length ? (
        <ul className="divide-y divide-navy/10 border border-navy/10 rounded-xl overflow-hidden bg-white">
          {events.map((ev) => (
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

      {/* Photo grid */}
      {photos?.length > 0 && (
        <>
          <h2 className="font-display text-2xl font-semibold mt-14 mb-5 text-navy">
            {isFr ? "Galerie" : "Gallery"}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {photos.map((p) => (
              <div key={p._id} className="aspect-square rounded-lg overflow-hidden bg-navy/5">
                {p.type === "video" ? (
                  <video src={p.url} className="w-full h-full object-cover" muted loop autoPlay playsInline />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.url} alt={p.caption_en || ""} className="w-full h-full object-cover" />
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
