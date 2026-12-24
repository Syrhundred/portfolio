import type { Metadata } from "next";
import { Field } from "@/components/Field";
import { PageShell } from "@/components/PageShell";
import { getI18n } from "@/i18n/dictionary";
import { fill, plural } from "@/i18n/format";
import { yearsOfExperience } from "@/lib/experience";
import { alternates } from "@/lib/seo";
import { Rich } from "@/components/Rich";
import { StackField } from "@/components/StackField";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  return { title: dict.meta.about, alternates: alternates(locale, "/about") };
}

export default async function AboutPage() {
  const { locale, dict } = await getI18n();
  const experience = plural(locale, dict.about.experience, await yearsOfExperience());

  return (
    <PageShell station="about" active="about">
      <h1 className="font-display text-[min(8vw,48px)] lg:text-[clamp(30px,3.6vw,56px)] leading-[1.05] tracking-[-0.03em]">
        {dict.name}
      </h1>
      <div className="flex flex-col gap-7 pt-4 lg:gap-10 lg:pt-7">
        <p className="max-w-[54ch] text-[17px] leading-[1.65] text-soft">
          <Rich text={fill(dict.about.intro, { experience })} />
        </p>
        {dict.about.fields.map((field) => (
          field.stack ? (
            <StackField key={field.label} label={field.label} stack={field.lines[0]} />
          ) : (
            <Field key={field.label} label={field.label} lines={field.lines} />
          )
        ))}
      </div>
    </PageShell>
  );
}
