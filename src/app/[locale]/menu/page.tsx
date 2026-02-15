import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import {useTranslations} from "next-intl";

export default function MenuPage({params}: {params: {locale: string}}) {
  const t = useTranslations("menu");

  return (
    <div className="min-h-screen bg-white">
      <NavBar locale={params.locale} />

      <Container className="py-14">
        <h1 className="text-4xl font-extrabold tracking-tight">{t("title")}</h1>
        <p className="mt-3 text-black/70">{t("subtitle")}</p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <a
            className="rounded-3xl border border-black/10 bg-black p-8 text-white shadow-sm hover:bg-black/90"
            href="https://maps.google.com/?cid=14583529241232299158"
            target="_blank"
            rel="noreferrer"
          >
            <div className="text-xl font-bold">{t("googleMenuTitle")}</div>
            <div className="mt-2 text-sm text-white/80">{t("googleMenuText")}</div>
          </a>

          <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
            <div className="text-xl font-bold">{t("imagesTitle")}</div>
            <div className="mt-2 text-sm text-black/70">
              {t("imagesText")}
            </div>

            <div className="mt-6 space-y-3 text-sm">
              <div className="rounded-2xl border border-black/10 bg-black/[0.02] p-4">
                <div className="font-semibold">{t("menuEnglish")}</div>
                <div className="text-black/60">{t("uploadLater")}</div>
              </div>

              <div className="rounded-2xl border border-black/10 bg-black/[0.02] p-4">
                <div className="font-semibold">{t("menuSpanish")}</div>
                <div className="text-black/60">{t("uploadLater")}</div>
              </div>
            </div>
          </div>
        </div>
      </Container>

      <Footer />
    </div>
  );
}
