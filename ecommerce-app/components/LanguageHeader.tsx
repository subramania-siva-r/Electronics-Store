"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function LanguageHeader() {
  const { language, translations } = useLanguage();

  return (
    <header className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
      <h2 className="text-xl font-semibold">{translations[language].headline}</h2>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        {translations[language].description}
      </p>
    </header>
  );
}
