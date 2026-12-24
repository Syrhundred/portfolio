"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  defaultLocale,
  isLocale,
  localeLabels,
  localeNames,
  locales,
  stripLocale,
  withLocale,
} from "@/i18n/config";

function useLocalePath() {
  // The default locale is served from the root (see src/proxy.ts), so only
  // `ru` and `kk` ever appear as a prefix in the browser path.
  const pathname = usePathname();
  const first = pathname.split("/")[1] ?? "";
  return {
    active: isLocale(first) ? first : defaultLocale,
    basePath: stripLocale(pathname),
  };
}

/** EN RU KK as links, in the footer. */
export function LocaleSwitcher({ label }: { label: string }) {
  const { active, basePath } = useLocalePath();

  return (
    <nav aria-label={label} className="-mx-2.5 flex">
      {locales.map((locale) => (
        <Link
          key={locale}
          href={withLocale(locale, basePath)}
          hrefLang={locale}
          aria-current={locale === active ? "true" : undefined}
          className={`flex h-11 min-w-11 items-center justify-center ${
            locale === active
              ? "text-ink underline underline-offset-4"
              : "transition-colors hover:text-ink"
          }`}
        >
          {localeLabels[locale]}
        </Link>
      ))}
    </nav>
  );
}

/**
 * The language in the top bar (on phones, on the stage): shows the current one, and a native select on
 * top of it opens the full names (the system picker on phones).
 */
export function LocaleSelect({ label }: { label: string }) {
  const { active, basePath } = useLocalePath();
  const router = useRouter();

  return (
    <span className="relative flex min-w-12 items-center justify-center gap-1 transition-colors hover:text-ink has-focus-visible:outline-2 has-focus-visible:-outline-offset-4">
      <span aria-hidden>{localeLabels[active]}</span>
      <svg aria-hidden viewBox="0 0 8 6" className="w-[7px] fill-none stroke-current stroke-[1.5]">
        <path d="m1 1.5 3 3 3-3" />
      </svg>
      <select
        aria-label={label}
        value={active}
        onChange={(e) => {
          if (isLocale(e.target.value)) router.push(withLocale(e.target.value, basePath));
        }}
        className="absolute inset-0 w-full cursor-pointer bg-paper text-[16px] text-ink opacity-0"
      >
        {locales.map((locale) => (
          <option key={locale} value={locale}>
            {localeNames[locale]}
          </option>
        ))}
      </select>
    </span>
  );
}
