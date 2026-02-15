import {useTranslations} from "next-intl";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import WeatherCard from "@/components/WeatherCard";

export default function HomePage({params}: {params: {locale: string}}) {
  const t = useTranslations("home");

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-white">
      <NavBar locale={params.locale} />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.18),transparent_55%)]" />
        <Container className="relative py-16 md:py-24">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl">
                {t("headline")}
              </h1>
              <p className="mt-4 text-lg text-black/70">
                {t("subheadline")}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`/${params.locale}/menu`}
                  className="rounded-full bg-black px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-black/90"
                >
                  {t("menuBtn")}
                </a>
                <a
                  href={`/${params.locale}/events`}
                  className="rounded-full border border-black/15 bg-white px-6 py-3 text-sm font-semibold text-black shadow-sm hover:bg-black/5"
                >
                  {t("eventsBtn")}
                </a>
                <a
                  href="https://maps.google.com/?cid=14583529241232299158"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-black/15 bg-white px-6 py-3 text-sm font-semibold text-black shadow-sm hover:bg-black/5"
                >
                  {t("directionsBtn")}
                </a>
              </div>

              <div className="mt-6 text-sm text-black/60">
                📍 Isla Carenero, Bocas del Toro, Panama <br />
                📞 +1 760-522-8133
              </div>
            </div>

            <WeatherCard locale={params.locale} />
          </div>
        </Container>
      </section>

      {/* FEATURE CARDS */}
      <section>
        <Container className="py-14">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
              <div className="text-lg font-semibold">{t("foodTitle")}</div>
              <p className="mt-2 text-sm text-black/70">{t("foodText")}</p>
            </div>

            <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
              <div className="text-lg font-semibold">{t("eventsTitle")}</div>
              <p className="mt-2 text-sm text-black/70">{t("eventsText")}</p>
            </div>

            <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
              <div className="text-lg font-semibold">{t("islandTitle")}</div>
              <p className="mt-2 text-sm text-black/70">{t("islandText")}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="bg-black/[0.02]">
        <Container className="py-14">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">{t("galleryTitle")}</h2>
              <p className="mt-2 text-black/60">{t("galleryText")}</p>
            </div>
            <a
              href={`/${params.locale}/gallery`}
              className="rounded-full bg-black px-5 py-2 text-sm font-semibold text-white hover:bg-black/90"
            >
              {t("viewGallery")}
            </a>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=900&q=80",
              "https://images.unsplash.com/photo-1526401485004-2aa7a3d0d33b?auto=format&fit=crop&w=900&q=80",
              "https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=900&q=80"
            ].map((src) => (
              <div key={src} className="aspect-[4/3] overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="Gallery" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <Container className="py-14">
          <h2 className="text-3xl font-bold tracking-tight">{t("contactTitle")}</h2>
          <p className="mt-2 text-black/60">{t("contactText")}</p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
              <div className="space-y-3 text-sm text-black/70">
                <div><span className="font-semibold text-black">{t("phone")}:</span> +1 760-522-8133</div>
                <div>
                  <span className="font-semibold text-black">{t("instagram")}:</span>{" "}
                  <a className="underline" href="https://instagram.com/los_raices" target="_blank" rel="noreferrer">
                    @los_raices
                  </a>
                </div>
                <div>
                  <span className="font-semibold text-black">{t("google")}:</span>{" "}
                  <a className="underline" href="https://maps.google.com/?cid=14583529241232299158" target="_blank" rel="noreferrer">
                    Los Raíces on Google Maps
                  </a>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="https://wa.me/17605228133"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-black/90"
                >
                  {t("whatsapp")}
                </a>

                <a
                  href={`/${params.locale}/menu`}
                  className="rounded-full border border-black/15 bg-white px-5 py-3 text-sm font-semibold text-black hover:bg-black/5"
                >
                  {t("menuBtn")}
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm">
              <iframe
                title="Los Raíces Map"
                src="https://www.google.com/maps?cid=14583529241232299158&output=embed"
                width="100%"
                height="100%"
                style={{border: 0, minHeight: 320}}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </Container>
      </section>

      <Footer />

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/17605228133"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-black/90"
      >
        WhatsApp
      </a>
    </div>
  );
}
