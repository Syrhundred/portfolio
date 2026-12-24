import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Unbounded } from "next/font/google";
import { lang } from "next/root-params";
import { Stage, type StageObject } from "@/components/Stage";
import { site } from "@/data/site";
import { locales, withLocale } from "@/i18n/config";
import { getI18n } from "@/i18n/dictionary";
import { stationPath, stations } from "@/lib/desk/stations";
import type { Station } from "@/lib/station";
import { themeScript } from "@/lib/theme";
import "../globals.css";

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  // cyrillic-ext carries the Kazakh letters (Ә Ғ Қ Ң Ү Ө Һ).
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400"],
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500"],
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["800"],
});

// Lets the phone tab bar reach the bottom edge, padded by the safe area.
export const viewport: Viewport = { viewportFit: "cover" };

export function generateStaticParams() {
  return locales.map((locale) => ({ lang: locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { dict } = await getI18n();
  return {
    metadataBase: new URL(site.url),
    title: dict.meta.home.title,
    description: dict.meta.home.description,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { locale, dict } = await getI18n();
  const name = (station: Station) => {
    if (station === "home") return dict.name;
    if (station === "about") return dict.nav.about;
    return station in dict.cases
      ? dict.cases[station as keyof typeof dict.cases].company
      : dict.projectsPage.items[station as keyof typeof dict.projectsPage.items].name;
  };
  const objects = Object.fromEntries(
    (Object.keys(stations) as Station[]).map((s) => [
      s,
      { href: withLocale(locale, stationPath(s)), name: name(s) },
    ]),
  ) as Record<Station, StageObject>;

  return (
    <html
      lang={await lang()}
      className={`${plexMono.variable} ${plexSans.variable} ${unbounded.variable} antialiased`}
      // the theme script sets data-theme before React hydrates
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans text-[16px] leading-[1.6] text-ink">
        <Stage objects={objects} facts={dict.room} label={dict.actions.stage} hint={dict.actions.spinGlobe} />
        {children}
        {/* Page views and Core Web Vitals; no-ops outside Vercel. Both need
            enabling in the Vercel dashboard (Analytics, Speed Insights). */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
