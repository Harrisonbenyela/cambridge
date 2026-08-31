"use client";

import { useLanguage } from "./LanguageProvider";

export default function LanguageToggle({ className = "" }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className={`inline-flex items-center rounded-full border border-white/30 text-xs font-semibold overflow-hidden ${className}`}
    >
      <button
        onClick={() => setLang("en")}
        className={`px-3 py-1 transition-colors ${
          lang === "en" ? "bg-gold text-navy" : "text-white/80 hover:text-white"
        }`}
        aria-pressed={lang === "en"}
      >
        EN
      </button>
      <button
        onClick={() => setLang("fr")}
        className={`px-3 py-1 transition-colors ${
          lang === "fr" ? "bg-gold text-navy" : "text-white/80 hover:text-white"
        }`}
        aria-pressed={lang === "fr"}
      >
        FR
      </button>
    </div>
  );
}
