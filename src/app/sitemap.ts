import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { work } from "@/data/work";
import { locales, withLocale } from "@/i18n/config";

/** Every page in every locale, each listing its translations. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/projects", "/about", ...work.map((w) => `/work/${w.slug}`)];
  const url = (locale: (typeof locales)[number], path: string) =>
    new URL(withLocale(locale, path), site.url).href;

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: url(locale, path),
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, url(l, path)])),
      },
    })),
  );
}
