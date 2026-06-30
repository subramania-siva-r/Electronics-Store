"use client";

import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";

export type Language = "en" | "es" | "fr";

type TranslationEntry = {
  greeting: string;
  farewell: string;
  headline: string;
  description: string;
};

type Translations = Record<Language, TranslationEntry>;

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  translations: Translations;
};

const STORAGE_KEY = "training-language-choice";

const translations: Translations = {
  en: {
    greeting: "Hello!",
    farewell: "Goodbye!",
    headline: "Language Switcher Exercise",
    description: "This page updates all text instantly using React context.",
  },
  es: {
    greeting: "¡Hola!",
    farewell: "¡Adiós!",
    headline: "Ejercicio de Cambio de Idioma",
    description: "Esta página actualiza todo el texto al instante usando contexto de React.",
  },
  fr: {
    greeting: "Bonjour !",
    farewell: "Au revoir !",
    headline: "Exercice de Changement de Langue",
    description: "Cette page met à jour tout le texte instantanément avec le contexte React.",
  },
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function isLanguage(value: string): value is Language {
  return value === "en" || value === "es" || value === "fr";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window === "undefined") {
      return "en";
    }

    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored && isLanguage(stored) ? stored : "en";
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, language);
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      translations,
    }),
    [language]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }

  return context;
}
