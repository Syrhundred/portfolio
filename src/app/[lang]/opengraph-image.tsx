import { isLocale, locales } from "@/i18n/config";
import { en } from "@/i18n/dictionaries/en";
import { kk } from "@/i18n/dictionaries/kk";
import { ru } from "@/i18n/dictionaries/ru";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Syrkhan Madiyev — Frontend Developer";
export const size = ogSize;
export const contentType = ogContentType;

const dictionaries = { en, ru, kk };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/** Site-wide link preview; pages without their own image inherit it. */
export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = dictionaries[isLocale(lang) ? lang : "en"];
  return ogImage({
    object: "about",
    eyebrow: "PORTFOLIO",
    title: dict.name,
    lines: [dict.role],
  });
}
