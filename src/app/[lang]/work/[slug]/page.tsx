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
    <PageShell station={item.slug}>
      <div className="flex justify-between gap-4 pb-8 font-mono text-[12px] tracking-[0.5px]">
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

      <header className="flex flex-col gap-4">
        <ViewTransition name={`company-${item.slug}`} share="morph" default="none">
          <h1 className="w-fit font-display text-[clamp(32px,4vw,64px)] leading-[1.03] tracking-[-0.03em]">
            {text.company}
          </h1>
        </ViewTransition>
        <p className="text-[19px] leading-snug">{text.project}</p>
        <p className="font-mono text-[12px] leading-relaxed text-muted">
          {text.companyAbout}
          <br />
          {text.dates}
        </p>
      </header>

      <article className="flex flex-col gap-14 pt-14">
        <div className="flex flex-col gap-7">
          <h2 className="font-mono text-[12px] tracking-[0.5px] text-muted">
            {dict.casePage.highlights}
          </h2>
          {/* Roomy on purpose: scrolling through these drives the 3D object. */}
          <ol className="flex flex-col">
            {text.highlights.map((line, i) => (
              <li
                key={line}
                className="flex gap-5 border-t border-line py-8 text-[18px] leading-[1.6] text-soft"
              >
                <span aria-hidden className="pt-1 font-mono text-[12px] text-muted">
                  {pad(i + 1)}
                </span>
                <span>
                  <Rich text={line} />
                </span>
              </li>
            ))}
          </ol>
        </div>
        <Field label={dict.casePage.role} lines={[text.role]} />
        <StackField label={dict.casePage.stack} stack={item.stack} />

        <StationLink
          to={next.slug}
          href={withLocale(locale, `/work/${next.slug}`)}
          className="group flex items-end justify-between gap-4 border-t-2 border-ink pt-6"
        >
          <span className="flex flex-col gap-2">
            <span className="font-mono text-[12px] tracking-[0.5px] text-muted">
              {dict.casePage.nextProject}
            </span>
            <span className="font-display text-[clamp(22px,2.4vw,34px)] leading-tight tracking-[-0.02em]">
              {dict.cases[next.slug].company}
            </span>
          </span>
          <span
            aria-hidden
            className="text-[28px] transition-transform duration-200 group-hover:translate-x-1.5"
          >
            →
          </span>
        </StationLink>
      </article>
    </PageShell>
  );
}
