import Image from "next/image";
import {useTranslations} from "next-intl";

type WeatherResponse = {
  current: {
    temp: number;
    wind_speed: number;
    humidity: number;
    weather: {description: string; icon: string}[];
  };
  daily: {
    dt: number;
    temp: {min: number; max: number};
    pop: number;
    weather: {description: string; icon: string}[];
  }[];
};

async function getWeather(): Promise<WeatherResponse | null> {
  const key = process.env.OPENWEATHER_API_KEY;
  if (!key) return null;

  // Isla Carenero / Bocas del Toro approx coordinates
  const lat = 9.343;
  const lon = -82.241;

  const url =
    `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}` +
    `&exclude=minutely,alerts&units=metric&appid=${key}`;

  const res = await fetch(url, {next: {revalidate: 1800}}); // refresh every 30 min
  if (!res.ok) return null;
  return res.json();
}

function formatDay(ts: number, locale: string) {
  return new Date(ts * 1000).toLocaleDateString(locale, {weekday: "short"});
}

export default async function WeatherCard({locale}: {locale: string}) {
  const t = useTranslations("weather");
  const data = await getWeather();

  if (!data) {
    return (
      <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
        <div className="text-lg font-semibold">{t("title")}</div>
        <div className="mt-2 text-sm text-black/60">
          {t("missingKey")}
        </div>
      </div>
    );
  }

  const current = data.current;
  const icon = current.weather?.[0]?.icon ?? "01d";
  const desc = current.weather?.[0]?.description ?? "";

  return (
    <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-lg font-semibold">{t("title")}</div>
          <div className="mt-1 text-sm text-black/60">{t("subtitle")}</div>

          <div className="mt-4 text-4xl font-bold">
            {Math.round(current.temp)}°C
          </div>

          <div className="mt-2 text-sm capitalize text-black/70">
            {desc}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-black/70">
            <div>
              <span className="font-semibold text-black">{t("wind")}:</span>{" "}
              {Math.round(current.wind_speed)} m/s
            </div>
            <div>
              <span className="font-semibold text-black">{t("humidity")}:</span>{" "}
              {Math.round(current.humidity)}%
            </div>
          </div>
        </div>

        <div className="shrink-0">
          <Image
            src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
            alt="Weather"
            width={80}
            height={80}
          />
        </div>
      </div>

      <div className="mt-6">
        <div className="text-sm font-semibold text-black">{t("forecast")}</div>
        <div className="mt-3 grid grid-cols-5 gap-2">
          {data.daily.slice(0, 5).map((d) => {
            const dIcon = d.weather?.[0]?.icon ?? "01d";
            return (
              <div
                key={d.dt}
                className="rounded-2xl border border-black/5 bg-black/[0.02] p-3 text-center"
              >
                <div className="text-xs font-semibold text-black/70">
                  {formatDay(d.dt, locale)}
                </div>
                <Image
                  className="mx-auto"
                  src={`https://openweathermap.org/img/wn/${dIcon}.png`}
                  alt="icon"
                  width={40}
                  height={40}
                />
                <div className="text-xs text-black/70">
                  {Math.round(d.temp.max)}° / {Math.round(d.temp.min)}°
                </div>
                <div className="mt-1 text-[10px] text-black/50">
                  {Math.round(d.pop * 100)}% {t("rain")}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
