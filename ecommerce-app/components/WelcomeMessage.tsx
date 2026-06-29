"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function WelcomeMessage() {
  const { language, translations } = useLanguage();

  return (
    <section className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
      <h3 className="text-lg font-medium">{translations[language].greeting}</h3>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Current locale: <strong>{language.toUpperCase()}</strong>
      </p>
    </section>
  );
}
