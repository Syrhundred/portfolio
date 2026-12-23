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
    <PageShell station="home">
      <title>{dict.notFound.title}</title>
      <div className="flex flex-col items-start gap-5">
        <p className="font-display text-[clamp(64px,9vw,140px)] leading-none tracking-[-0.04em]">404</p>
        <h1 className="text-[22px] leading-snug">{dict.notFound.heading}</h1>
        <p className="max-w-[46ch] pb-4 text-soft">{dict.notFound.text}</p>
        <OutlineButton href={withLocale(locale, "/")}>{dict.notFound.home}</OutlineButton>
      </div>
    </PageShell>
  );
}
