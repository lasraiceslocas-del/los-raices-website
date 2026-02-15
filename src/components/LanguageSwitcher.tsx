"use client";

import {usePathname} from "next/navigation";
import Link from "next/link";
import {locales, type Locale} from "@/i18n/routing";

const labels: Record<Locale, string> = {
  en: "EN",
  es: "ES",
  de: "DE",
  fr: "FR"
};

export default function LanguageSwitcher({currentLocale}: {currentLocale: string}) {
  const pathname = usePathname();

  function getPathForLocale(locale: Locale) {
    // Replace the first segment with the new locale
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length === 0) return `/${locale}`;
    segments[0] = locale;
    return "/" + segments.join("/");
  }

  return (
    <div className="flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-sm shadow-sm backdrop-blur">
      {locales.map((loc) => {
        const active = loc === currentLocale;
        return (
          <Link
            key={loc}
            href={getPathForLocale(loc)}
            className={
              active
                ? "font-semibold text-black"
                : "text-black/60 hover:text-black"
            }
          >
            {labels[loc]}
          </Link>
        );
      })}
    </div>
  );
}
