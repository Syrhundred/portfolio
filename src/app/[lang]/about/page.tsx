import type { Metadata } from "next";
import { CopyEmail } from "@/components/CopyEmail";
import { Field } from "@/components/Field";
import { OutlineButton } from "@/components/OutlineButton";
import { PageShell } from "@/components/PageShell";
import { ProfileHeader } from "@/components/ProfileHeader";
import { Tabs } from "@/components/Tabs";
import { phoneHref, site } from "@/data/site";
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
    <PageShell>
      <ProfileHeader />
      <Tabs active="about" />
      <div className="flex w-full max-w-[500px] flex-col gap-9 px-5 pt-7">
        <p className="leading-[1.7] text-soft">
          <Rich text={fill(dict.about.intro, { experience })} />
        </p>
        {dict.about.fields.map((field) => (
          field.stack ? (
            <StackField key={field.label} label={field.label} stack={field.lines[0]} />
          ) : (
            <Field key={field.label} label={field.label} lines={field.lines} />
          )
        ))}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          {/* Links are 24px tall (touch-target minimum); no gap keeps the
              rhythm of the other fields. */}
          <div className="flex flex-col">
            <h2 className="pb-[2px] text-muted">{dict.about.contact}</h2>
            <CopyEmail
              email={site.email}
              hint={dict.actions.copyEmail}
              copied={dict.actions.copied}
              className="flex min-h-6 items-center hover:underline"
            />
            <a href={phoneHref} className="flex min-h-6 items-center hover:underline">
              {site.phone}
            </a>
          </div>
          <div className="flex gap-2">
            <OutlineButton href={site.cv} external>
              {dict.actions.cv}
            </OutlineButton>
            <OutlineButton href={site.linkedin} external>
              {dict.actions.linkedin}
            </OutlineButton>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
