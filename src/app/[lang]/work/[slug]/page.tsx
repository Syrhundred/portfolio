import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { CaseHero } from "@/components/CaseHero";
import { CaseKeys } from "@/components/CaseKeys";
import { Field } from "@/components/Field";
import { OutlineButton } from "@/components/OutlineButton";
import { PageShell } from "@/components/PageShell";
import { Rich } from "@/components/Rich";
import { StackField } from "@/components/StackField";
import { work } from "@/data/work";
import { withLocale } from "@/i18n/config";
import { getI18n } from "@/i18n/dictionary";
import { fill } from "@/i18n/format";
import { alternates } from "@/lib/seo";

export function generateStaticParams() {
  return work.map(({ slug }) => ({ slug }));
}

// Every slug is prerendered and the whole page depends on it, so there is no
// URL-independent shell worth streaming.
export const instant = false;

// Unknown slugs wait for the full render, so they 404 from the server instead
// of streaming a 200 App Shell (see [...missing]/page.tsx).
export const ensureStatic = "navigation";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { locale, dict } = await getI18n();
  const item = work.find((w) => w.slug === slug);
  if (!item) return { title: dict.meta.home.title };
  return {
    title: fill(dict.meta.case, { company: dict.cases[item.slug].company }),
    alternates: alternates(locale, `/work/${item.slug}`),
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

export default async function CasePage({
  params,
}: PageProps<"/[lang]/work/[slug]">) {
  const { slug } = await params;
  const index = work.findIndex((w) => w.slug === slug);
  if (index === -1) notFound();

  const { locale, dict } = await getI18n();
  const item = work[index];
  const text = dict.cases[item.slug];
  const next = work[(index + 1) % work.length];
  const prev = work[(index - 1 + work.length) % work.length];

  return (
    <PageShell>
      <div className="flex w-full max-w-[520px] justify-between pb-6">
        <Link href={withLocale(locale, "/")} className="hover:underline">
          ← {dict.actions.back}
        </Link>
        <span className="text-muted">
          {/* Keyboard hint, only where there is a keyboard and mouse. */}
          <span className="mr-5 hidden pointer-fine:inline">
            ← → {dict.casePage.otherCases}
          </span>
          {pad(index + 1)} / {pad(work.length)}
        </span>
      </div>
      <CaseKeys
        prev={withLocale(locale, `/work/${prev.slug}`)}
        next={withLocale(locale, `/work/${next.slug}`)}
      />

      <ViewTransition name={`mark-${item.slug}`} share="morph" default="none">
        <CaseHero slug={item.slug} />
      </ViewTransition>

      <div className="flex flex-col items-center gap-2 pt-7 pb-8 text-center">
        <ViewTransition name={`company-${item.slug}`} share="morph" default="none">
          <h1>{text.company}</h1>
        </ViewTransition>
        <p className="text-[11px] tracking-[0.5px] text-muted">
          {text.companyAbout}
        </p>
        <p>{text.project}</p>
        <p className="text-muted">{text.dates}</p>
      </div>

      <hr className="h-0.5 w-full max-w-[520px] border-0 bg-ink" />

      <article className="flex w-full max-w-[500px] flex-col gap-9 px-5 pt-7">
        <Field label={dict.casePage.role} lines={[text.role]} />
        <StackField label={dict.casePage.stack} stack={item.stack} />

        <div className="flex flex-col gap-2.5">
          <h2 className="text-muted">{dict.casePage.highlights}</h2>
          <ul className="flex flex-col gap-2.5">
            {text.highlights.map((line) => (
              <li key={line} className="flex gap-3 leading-[1.7] text-soft">
                <span aria-hidden>—</span>
                <span>
                  <Rich text={line} />
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-rule pt-6">
          <div className="flex flex-col gap-[5px]">
            <span className="text-muted">{dict.casePage.nextProject}</span>
            <span>{dict.cases[next.slug].company}</span>
          </div>
          <OutlineButton href={withLocale(locale, `/work/${next.slug}`)}>
            {dict.actions.view}
          </OutlineButton>
        </div>
      </article>
    </PageShell>
  );
}
