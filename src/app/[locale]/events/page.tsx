import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import {useTranslations} from "next-intl";

const demoEvents = [
  {date: "2026-02-20", title: "Live Music Night", description: "Local Caribbean vibes + cocktails."},
  {date: "2026-02-24", title: "Sunset BBQ", description: "Grill specials + cold beers by the water."},
  {date: "2026-03-02", title: "Private Event", description: "Reserved venue event (limited access)."}
];

export default function EventsPage({params}: {params: {locale: string}}) {
  const t = useTranslations("events");

  return (
    <div className="min-h-screen bg-white">
      <NavBar locale={params.locale} />

      <Container className="py-14">
        <h1 className="text-4xl font-extrabold tracking-tight">{t("title")}</h1>
        <p className="mt-3 text-black/70">{t("subtitle")}</p>

        <div className="mt-10 grid gap-4">
          {demoEvents.map((e) => (
            <div
              key={e.title}
              className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm"
            >
              <div className="text-sm font-semibold text-black/60">{e.date}</div>
              <div className="mt-1 text-xl font-bold">{e.title}</div>
              <div className="mt-2 text-sm text-black/70">{e.description}</div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-black/10 bg-black/[0.02] p-6">
          <div className="text-lg font-bold">{t("comingSoonTitle")}</div>
          <div className="mt-2 text-sm text-black/70">
            {t("comingSoonText")}
          </div>
        </div>
      </Container>

      <Footer />
    </div>
  );
}
