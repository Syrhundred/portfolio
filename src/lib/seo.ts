import type { Metadata } from "next";
import { site } from "@/data/site";
import { defaultLocale, locales, withLocale, type Locale } from "@/i18n/config";

/**
 * Canonical URL plus hreflang links for one page in every locale. Paths are
 * app-relative (`/about`); `metadataBase` in the root layout makes them
 * absolute. `x-default` points at the English page, served from the root.
 */
export function alternates(locale: Locale, path: string): Metadata["alternates"] {
  return {
    canonical: withLocale(locale, path),
    languages: {
      ...Object.fromEntries(locales.map((l) => [l, withLocale(l, path)])),
      "x-default": withLocale(defaultLocale, path),
    },
  };
}

/** schema.org Person for the home page: who this site is about. */
export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Syrkhan Madiyev",
  jobTitle: "Frontend Developer",
  url: site.url,
  email: `mailto:${site.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Almaty",
    addressCountry: "KZ",
  },
  sameAs: [site.linkedin, "https://github.com/Syrhundred"],
  knowsAbout: ["React", "Next.js", "TypeScript", "Tauri", "Rust", "Vue", "Nuxt"],
};

/** JSON for a `<script type="application/ld+json">`, with `<` escaped. */
export function jsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
