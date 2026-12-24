import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { CaseKeys } from "@/components/CaseKeys";
import { Field } from "@/components/Field";
import { PageShell } from "@/components/PageShell";
import { Rich } from "@/components/Rich";
import { StackField } from "@/components/StackField";
import { StationLink } from "@/components/StationMark";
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
    <PageShell station={item.slug} active="work" within>
      {/* Phones have the back button on the stage. */}
      <div className="-mt-3 hidden items-center justify-between gap-4 pb-5 font-mono text-[13px] tracking-[0.5px] lg:flex">
        <Link href={withLocale(locale, "/")} className="flex h-11 items-center hover:underline">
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

      <header className="flex flex-col gap-3 lg:gap-4">
        <ViewTransition name={`company-${item.slug}`} share="morph" default="none">
          <h1 className="w-fit font-display text-[min(8.4vw,52px)] lg:text-[clamp(32px,4vw,64px)] leading-[1.03] tracking-[-0.03em]">
            {text.company}
          </h1>
        </ViewTransition>
        <p className="text-[19px] leading-snug">{text.project}</p>
        <p className="font-mono text-[13px] leading-relaxed text-muted">
          {text.companyAbout}
        </p>
        {/* The basics before the story: role, dates, stack. */}
        <div className="mt-2 flex flex-col gap-5 border-t border-line pt-5 lg:mt-3 lg:gap-6 lg:pt-6">
          <div className="grid grid-cols-2 gap-x-5 lg:gap-x-6">
            <Field label={dict.casePage.role} lines={[text.role]} />
            <Field label={dict.casePage.dates} lines={[text.dates]} />
          </div>
          <StackField label={dict.casePage.stack} stack={item.stack} />
        </div>
      </header>

      <article className="flex flex-col gap-9 pt-9 lg:gap-12 lg:pt-12">
        <div className="flex flex-col gap-4 lg:gap-7">
          <h2 className="font-mono text-[13px] tracking-[0.5px] text-muted">
            {dict.casePage.highlights}
          </h2>
          {/* Roomy on purpose: scrolling through these drives the 3D object. */}
          <ol className="flex flex-col">
            {text.highlights.map((line, i) => (
              <li
                key={line}
                className="flex gap-3.5 border-t border-line py-4 text-[17px] leading-[1.55] text-soft lg:gap-5 lg:py-6 lg:text-[18px] lg:leading-[1.6]"
              >
                <span aria-hidden className="pt-1 font-mono text-[13px] text-muted">
                  {pad(i + 1)}
                </span>
                <span>
                  <Rich text={line} />
                </span>
              </li>
            ))}
          </ol>
        </div>
        <nav className="grid grid-cols-2 gap-2.5 lg:gap-6 lg:border-t-2 lg:border-ink lg:pt-6">
          {[
            { slug: prev.slug, label: dict.casePage.prevProject, arrow: "←", side: "" },
            { slug: next.slug, label: dict.casePage.nextProject, arrow: "→", side: "items-end text-right" },
          ].map(({ slug, label, arrow, side }) => (
            <StationLink
              key={arrow}
              to={slug}
              href={withLocale(locale, `/work/${slug}`)}
              className={`group flex flex-col gap-2 max-lg:border max-lg:border-ink max-lg:p-3.5 max-lg:active:bg-thumb ${side}`}
            >
              <span className="font-mono text-[13px] text-muted">{label}</span>
              <span className="font-display text-[16px] lg:text-[clamp(17px,1.7vw,25px)] leading-tight tracking-[-0.02em] group-hover:underline">
                {dict.cases[slug].company}
              </span>
              <span aria-hidden className="mt-auto text-[24px] leading-none">
                {arrow}
              </span>
            </StationLink>
          ))}
        </nav>
      </article>
    </PageShell>
  );
}
