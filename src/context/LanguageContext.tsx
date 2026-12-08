"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Locale, LocalizedText } from "@/types/portfolio";
import { UI_COPY, type UiDictionary } from "@/data/portfolio";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: UiDictionary;
  pick: (value: LocalizedText) => string;
}

const STORAGE_KEY = "mm-portfolio-locale";

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "uz" || saved === "ru") {
        setLocaleState(saved);
        document.documentElement.lang = saved;
        return;
      }
    } catch {
      // Ignore restricted storage environments
    }
    document.documentElement.lang = "en";
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write failures
    }
  }, []);

  const pick = useCallback(
    (value: LocalizedText) => value[locale] ?? value.en,
    [locale]
  );

  const contextValue = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      t: UI_COPY[locale],
      pick,
    }),
    [locale, setLocale, pick]
  );

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used inside <LanguageProvider>");
  }
  return ctx;
}
