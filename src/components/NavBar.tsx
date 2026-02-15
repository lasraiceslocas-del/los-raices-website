import Link from "next/link";
import {useTranslations} from "next-intl";
import Container from "./Container";
import LanguageSwitcher from "./LanguageSwitcher";

export default function NavBar({locale}: {locale: string}) {
  const t = useTranslations("nav");

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/70 backdrop-blur">
      <Container className="flex items-center justify-between py-3">
        <Link href={`/${locale}`} className="text-lg font-bold tracking-tight">
          Los Raíces
        </Link>

        <nav className="hidden items-center gap-6 text-sm md:flex">
          <Link className="hover:underline" href={`/${locale}/menu`}>{t("menu")}</Link>
          <Link className="hover:underline" href={`/${locale}/events`}>{t("events")}</Link>
          <Link className="hover:underline" href={`/${locale}/gallery`}>{t("gallery")}</Link>
          <Link className="hover:underline" href={`/${locale}#contact`}>{t("contact")}</Link>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/17605228133"
            className="hidden rounded-full bg-black px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-black/90 md:inline-block"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>

          <LanguageSwitcher currentLocale={locale} />
        </div>
      </Container>
    </header>
  );
}
