"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { TRANSLATIONS, type TranslationDict } from "./translations";

export type Locale = "ar" | "en";

interface LanguageContextValue {
  locale: Locale;
  dir: "rtl" | "ltr";
  dict: TranslationDict;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: <T>(ar: T, en: T) => T;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("ar");

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    if (typeof window !== "undefined") {
      localStorage.setItem("xlcodex-locale", next);
    }
  };

  useEffect(() => {
    const saved = localStorage.getItem("xlcodex-locale");
    if (saved === "ar" || saved === "en") {
      setLocaleState(saved);
    }
  }, []);

  useEffect(() => {
    const dir = locale === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    document.title = TRANSLATIONS[locale].meta.title;
  }, [locale]);

  const dir = locale === "ar" ? "rtl" : "ltr";
  const dict = TRANSLATIONS[locale];

  const toggleLocale = () => setLocale(locale === "ar" ? "en" : "ar");

  const t = <T,>(ar: T, en: T): T => (locale === "ar" ? ar : en);

  return (
    <LanguageContext.Provider value={{ locale, dir, dict, setLocale, toggleLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
