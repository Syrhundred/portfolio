import type { Metadata } from "next";
import { ViewTransition } from "react";
import { CompanyMark } from "@/components/CompanyMark";
import { PageShell } from "@/components/PageShell";
import { Rich } from "@/components/Rich";
import { StationLink } from "@/components/StationMark";
import { work } from "@/data/work";
import { withLocale } from "@/i18n/config";
import { getI18n } from "@/i18n/dictionary";
import { fill, plural } from "@/i18n/format";
import { yearsOfExperience } from "@/lib/experience";
import { alternates, jsonLd, personJsonLd } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getI18n();
  return { alternates: alternates(locale, "/") };
}

export default async function WorkPage() {
  const { locale, dict } = await getI18n();
  const experience = plural(locale, dict.about.experience, await yearsOfExperience());

  return (
    <PageShell station="home" active="work">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(personJsonLd) }}
      />
      <header className="flex flex-col gap-3 lg:gap-5">
        <h1 className="font-display text-[min(8vw,48px)] leading-[1.02] lg:text-[clamp(34px,4.3vw,68px)] tracking-[-0.03em]">
          {dict.name}
        </h1>
        <p className="font-mono text-[13px]">{dict.role}</p>
        <p className="max-w-[54ch] text-[17px] leading-[1.6] lg:pt-2 lg:leading-[1.65] text-soft">
          <Rich text={fill(dict.about.intro, { experience })} />
        </p>
      </header>

      <h2 className="pt-9 pb-3 font-mono lg:pt-16 lg:pb-4 text-[13px] tracking-[0.5px] text-muted">
        {dict.workTitle}
      </h2>
      <ul>
        {work.map(({ slug }) => {
          const item = dict.cases[slug];
          return (
            <li key={slug} className="border-t border-line last:border-b">
              <StationLink
                to={slug}
                href={withLocale(locale, `/work/${slug}`)}
                className="group flex items-center gap-4 py-4 max-lg:active:bg-thumb lg:py-5"
              >
                <CompanyMark slug={slug} />
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  {/* Grows into the case page's title (see globals.css). */}
                  <ViewTransition name={`company-${slug}`} share="morph" default="none">
                    <span className="w-fit font-display text-[18px] leading-tight tracking-[-0.01em]">
                      {item.company}
                    </span>
                  </ViewTransition>
                  <span className="text-[15px] text-soft sm:text-[16px]">{item.project}</span>
                  <span className="font-mono text-[13px] text-muted">{item.dates}</span>
                </span>
                <span
                  aria-hidden
                  className="text-[20px] transition-transform duration-200 group-hover:translate-x-1.5"
                >
                  →
                </span>
              </StationLink>
            </li>
          );
        })}
      </ul>
    </PageShell>
  );
}
