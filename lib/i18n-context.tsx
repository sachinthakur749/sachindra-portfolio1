"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { translations, type Lang, type Translation } from "@/lib/i18n";

type I18nState = {
  lang: Lang;
  t: Translation;
  setLang: (l: Lang) => void;
};

const I18nContext = createContext<I18nState | null>(null);

export function I18nProvider({ children, initialLang = "en" }: { children: ReactNode; initialLang?: Lang }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const t = translations[lang];

  const setLangMemo = useCallback((l: Lang) => {
    setLang(l);
  }, []);

  return (
    <I18nContext.Provider value={{ lang, t, setLang: setLangMemo }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
