import { useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { OnboardingCarousel } from "@/components/OnboardingCarousel";
import { api } from "@/lib/api";
import { setAuthMode } from "@/lib/session";
import { useT, type Lang } from "@/lib/i18n";

export function AppEntry() {
  const navigate = useNavigate();
  const [showSplash, setShowSplash] = useState(true);
  const { hasSelectedLanguage, lang, setLang, t } = useT();

  useEffect(() => {
    void api.warmup();
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const splashTimer = window.setTimeout(() => setShowSplash(false), reduceMotion ? 700 : 2200);

    return () => window.clearTimeout(splashTimer);
  }, []);

  const completeOnboarding = () => {
    setAuthMode("signup");
    navigate({ to: "/auth/signup", replace: true });
  };

  if (showSplash) {
    return (
      <main
        className="anga-app-shell app-splash grid h-[100dvh] place-items-center overflow-hidden bg-background text-foreground"
        aria-label="Anga is opening"
      >
        <span className="app-splash-glow" aria-hidden="true" />
        <span className="auth-brand app-splash-word relative text-[3.25rem] leading-none tracking-[-0.055em] text-primary">
          anga
        </span>
      </main>
    );
  }

  if (hasSelectedLanguage === null) return null;

  if (!hasSelectedLanguage) {
    return (
      <div className="app-onboarding-enter relative h-[100dvh] overflow-hidden overscroll-none">
        <LanguagePicker lang={lang} onSelect={setLang} t={t} />
      </div>
    );
  }

  return (
    <div className="app-onboarding-enter relative h-[100dvh] overflow-hidden overscroll-none">
      <OnboardingCarousel onComplete={completeOnboarding} />
    </div>
  );
}

function LanguagePicker({
  lang,
  onSelect,
  t,
}: {
  lang: Lang;
  onSelect: (language: Lang) => void;
  t: ReturnType<typeof useT>["t"];
}) {
  return (
    <div className="absolute inset-0 z-50 grid place-items-center bg-foreground/35 px-6 backdrop-blur-sm">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="language-picker-title"
        className="w-full max-w-sm rounded-3xl bg-card p-6 text-center shadow-2xl"
      >
        <span className="auth-brand text-3xl tracking-[-0.045em] text-primary">anga</span>
        <h1 id="language-picker-title" className="mt-5 text-2xl font-bold tracking-tight">
          {t("chooseLanguage")}
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{t("languagePrompt")}</p>
        <div className="mt-6 grid gap-3">
          {(["en", "hi"] as const).map((language) => (
            <button
              key={language}
              type="button"
              onClick={() => onSelect(language)}
              className={`min-h-14 rounded-2xl border px-5 text-left text-base font-semibold transition active:scale-[0.98] ${
                lang === language
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground"
              }`}
            >
              {language === "en" ? "English" : "हिंदी"}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
