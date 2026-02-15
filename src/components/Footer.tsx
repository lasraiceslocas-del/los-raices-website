import Container from "./Container";
import {useTranslations} from "next-intl";

export default function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="border-t border-black/10 bg-white">
      <Container className="py-10 text-sm text-black/70">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-base font-semibold text-black">Los Raíces</div>
            <div>{t("tagline")}</div>
          </div>

          <div className="space-y-1 text-right">
            <div>{t("phone")}: +1 760-522-8133</div>
            <div>
              Instagram:{" "}
              <a className="underline" href="https://instagram.com/los_raices" target="_blank" rel="noreferrer">
                @los_raices
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 text-xs text-black/50">
          © {new Date().getFullYear()} Los Raíces. {t("rights")}
        </div>
      </Container>
    </footer>
  );
}
