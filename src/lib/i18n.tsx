"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";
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
const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === "xlcodex-locale") callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): Locale {
  const saved = window.localStorage.getItem("xlcodex-locale");
  return saved === "en" ? "en" : "ar";
}

function getServerSnapshot(): Locale {
  return "ar";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setLocale = (next: Locale) => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem("xlcodex-locale", next);
      listeners.forEach((cb) => cb());
    }
  };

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
