import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { IBM_Plex_Mono, Unbounded } from "next/font/google";
import { lang } from "next/root-params";
import { site } from "@/data/site";
import { locales } from "@/i18n/config";
import { getI18n } from "@/i18n/dictionary";
import { themeScript } from "@/lib/theme";
import "../globals.css";

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  // cyrillic-ext carries the Kazakh letters (Ә Ғ Қ Ң Ү Ө Һ).
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400"],
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["800"],
});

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
  return (
    <html
      lang={await lang()}
      className={`${plexMono.variable} ${unbounded.variable} h-full antialiased`}
      // the theme script sets data-theme before React hydrates
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-primary min-h-full text-[13px] leading-[1.3] tracking-[0.6px] text-ink">
        {children}
        {/* Page views and Core Web Vitals; no-ops outside Vercel. Both need
            enabling in the Vercel dashboard (Analytics, Speed Insights). */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
