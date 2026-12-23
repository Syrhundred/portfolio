import { work } from "@/data/work";
import { isLocale, locales } from "@/i18n/config";
import { en } from "@/i18n/dictionaries/en";
import { kk } from "@/i18n/dictionaries/kk";
import { ru } from "@/i18n/dictionaries/ru";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Case study — Syrkhan Madiyev";
export const size = ogSize;
export const contentType = ogContentType;

const dictionaries = { en, ru, kk };

export function generateStaticParams() {
  return locales.flatMap((lang) => work.map(({ slug }) => ({ lang, slug })));
}

/** Link preview for a case study: its desk object, company, project and dates. */
export default async function Image({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const dict = dictionaries[isLocale(lang) ? lang : "en"];
  const object = work.find((w) => w.slug === slug)?.slug ?? work[0].slug;
  const text = dict.cases[object];
  return ogImage({
    object,
    eyebrow: `${dict.name} — ${dict.role}`,
    title: text.company,
    lines: [text.project, text.dates],
  });
}
