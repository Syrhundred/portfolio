import { AsciiGlobe } from "@/components/AsciiGlobe";
import { OutlineButton } from "@/components/OutlineButton";
import { PageShell } from "@/components/PageShell";
import { withLocale } from "@/i18n/config";
import { getI18n } from "@/i18n/dictionary";

/**
 * The 404 for every unknown URL (see `[...missing]/page.tsx`) and for unknown
 * case slugs. With the root layout under `[lang]`, Next sends an error shell
 * and React renders this on the client, so the title is set with a hoisted
 * <title> rather than `generateMetadata`, which this file does not get.
 */
export default async function NotFound() {
  const { locale, dict } = await getI18n();

  return (
    <PageShell>
      <title>{dict.notFound.title}</title>
      <AsciiGlobe hint={dict.actions.spinGlobe} />
      <div className="flex flex-col items-center gap-3 pt-7 pb-9 text-center">
        <p className="font-display text-[40px] leading-none tracking-normal">404</p>
        <h1 className="pt-2">{dict.notFound.heading}</h1>
        <p className="max-w-[360px] text-muted">{dict.notFound.text}</p>
      </div>
      <OutlineButton href={withLocale(locale, "/")}>{dict.notFound.home}</OutlineButton>
    </PageShell>
  );
}
