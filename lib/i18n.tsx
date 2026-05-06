"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import pt from "@/locales/pt.json";
import en from "@/locales/en.json";

type Lang = "pt" | "en";
type Translations = typeof pt;

const translations: Record<Lang, Translations> = { pt, en };

interface I18nCtx {
  lang: Lang;
  t: Translations;
  toggle: () => void;
}

const I18nContext = createContext<I18nCtx>({
  lang: "pt",
  t: pt,
  toggle: () => {},
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("pt");
  const toggle = () => setLang((l) => (l === "pt" ? "en" : "pt"));
  return (
    <I18nContext.Provider value={{ lang, t: translations[lang], toggle }}>
      {children}
    </I18nContext.Provider>
  );
}

export const useI18n = () => useContext(I18nContext);
