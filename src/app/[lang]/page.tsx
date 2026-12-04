import type { Metadata } from "next";
import { ViewTransition } from "react";
import { CompanyMark } from "@/components/CompanyMark";
import { OutlineButton } from "@/components/OutlineButton";
import { PageShell } from "@/components/PageShell";
import { ProfileHeader } from "@/components/ProfileHeader";
import { Tabs } from "@/components/Tabs";
import { work } from "@/data/work";
import { withLocale } from "@/i18n/config";
import { getI18n } from "@/i18n/dictionary";
import { alternates, jsonLd, personJsonLd } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getI18n();
  return { alternates: alternates(locale, "/") };
}

export default async function WorkPage() {
  const { locale, dict } = await getI18n();

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(personJsonLd) }}
      />
      <ProfileHeader />
      <Tabs active="work" />
      <ul className="flex w-full max-w-[500px] flex-col gap-9 px-5 pt-6">
        {work.map(({ slug }) => {
          const item = dict.cases[slug];
          return (
            <li key={slug} className="flex items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                {/* Morphs into the case page's hero and title (see globals.css). */}
                <ViewTransition name={`mark-${slug}`} share="morph" default="none">
                  <CompanyMark slug={slug} />
                </ViewTransition>
                <div className="flex flex-col gap-[5px]">
                  <ViewTransition name={`company-${slug}`} share="morph" default="none">
                    <h2>{item.company}</h2>
                  </ViewTransition>
                  <p className="text-[11px] tracking-[0.5px] text-muted">
                    {item.companyAbout}
                  </p>
                  <p>{item.summary}</p>
                  <p>{item.dates}</p>
                </div>
              </div>
              <OutlineButton href={withLocale(locale, `/work/${slug}`)}>
                {dict.actions.view}
              </OutlineButton>
            </li>
          );
        })}
      </ul>
    </PageShell>
  );
}
