import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import {useTranslations} from "next-intl";

const photos = [
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1526401485004-2aa7a3d0d33b?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=1200&q=80"
];

export default function GalleryPage({params}: {params: {locale: string}}) {
  const t = useTranslations("gallery");

  return (
    <div className="min-h-screen bg-white">
      <NavBar locale={params.locale} />

      <Container className="py-14">
        <h1 className="text-4xl font-extrabold tracking-tight">{t("title")}</h1>
        <p className="mt-3 text-black/70">{t("subtitle")}</p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {photos.map((src) => (
            <div
              key={src}
              className="aspect-[4/3] overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="Los Raíces" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </Container>

      <Footer />
    </div>
  );
}
