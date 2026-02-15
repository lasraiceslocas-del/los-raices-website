import type {Metadata} from "next";
import {NextIntlClientProvider} from "next-intl";
import {getMessages} from "next-intl/server";
import "../globals.css";
import {locales} from "@/i18n/routing";

export const metadata: Metadata = {
  title: "Los Raíces | Isla Carenero, Bocas del Toro",
  description: "Restaurant & events on Isla Carenero, Bocas del Toro, Panama."
};

export function generateStaticParams() {
  return locales.map((locale) => ({locale}));
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: {locale: string};
}) {
  const messages = await getMessages();

  return (
    <html lang={params.locale}>
      <body>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
