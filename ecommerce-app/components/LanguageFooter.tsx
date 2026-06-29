"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function LanguageFooter() {
  const { language, translations } = useLanguage();

  return (
    <footer className="rounded-lg border border-zinc-200 p-4 text-sm dark:border-zinc-800">
      <p>{translations[language].farewell}</p>
    </footer>
  );
}
