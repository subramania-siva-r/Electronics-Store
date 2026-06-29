"use client";

import { Language, useLanguage } from "@/context/LanguageContext";

const LANGUAGES: Array<{ code: Language; label: string }> = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "fr", label: "Français" },
];

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
      <label htmlFor="language-picker" className="mb-2 block text-sm font-medium">
        Select language
      </label>
      <select
        id="language-picker"
        value={language}
        onChange={(event) => setLanguage(event.target.value as Language)}
        className="w-full rounded-md border border-zinc-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-zinc-700"
      >
        {LANGUAGES.map((entry) => (
          <option key={entry.code} value={entry.code}>
            {entry.label}
          </option>
        ))}
      </select>
    </div>
  );
}
