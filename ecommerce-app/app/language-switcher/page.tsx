import LanguageFooter from "@/components/LanguageFooter";
import LanguageHeader from "@/components/LanguageHeader";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import WelcomeMessage from "@/components/WelcomeMessage";
import { LanguageProvider } from "@/context/LanguageContext";

export default function LanguageSwitcherPage() {
  return (
    <main className="mx-auto w-full max-w-3xl space-y-6 px-6 py-10">
      <LanguageProvider>
        <LanguageHeader />
        <LanguageSwitcher />
        <WelcomeMessage />
        <LanguageFooter />
      </LanguageProvider>
    </main>
  );
}
