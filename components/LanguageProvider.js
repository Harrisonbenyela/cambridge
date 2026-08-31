"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { dictionary } from "@/lib/dictionary";

const LanguageContext = createContext({
  lang: "en",
  setLang: () => {},
  t: dictionary.en,
});

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("en");

  useEffect(() => {
    const saved = typeof window !== "undefined" && localStorage.getItem("cbs_lang");
    if (saved === "en" || saved === "fr") setLangState(saved);
  }, []);

  function setLang(next) {
    setLangState(next);
    if (typeof window !== "undefined") localStorage.setItem("cbs_lang", next);
  }

  const t = dictionary[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

// Helper for reading bilingual content objects like { en: {...}, fr: {...} }
export function pick(obj, lang) {
  if (!obj) return null;
  return obj[lang] ?? obj.en ?? obj.fr ?? null;
}
