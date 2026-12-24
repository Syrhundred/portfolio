import { Footer } from "@/components/Footer";
import { LocaleSelect } from "@/components/LocaleSwitcher";
import { SiteNav, type NavKey } from "@/components/SiteNav";
import { StationMark } from "@/components/StationMark";
import { TabBar } from "@/components/TabBar";
import { ThemeButton } from "@/components/ThemeToggle";
import { withLocale } from "@/i18n/config";
import { getI18n } from "@/i18n/dictionary";
import type { Station } from "@/lib/station";
import Link from "next/link";

/**
 * The reading column: left half on wide screens, below the stage on phones.
 * `station` is the object the 3D desk shows for this page. On phones the menu
 * is a tab bar at the bottom, and back, language and theme lie on the stage.
 */
export async function PageShell({
  children,
  station,
  active,
  within,
}: {
  children: React.ReactNode;
  station: Station;
  active?: NavKey;
  /** The page belongs to `active` but is not that page itself. */
  within?: boolean;
}) {
  const { locale, dict } = await getI18n();

  return (
    <main className="flex min-h-[calc(100svh-var(--spacing-stage))] flex-col pb-bar lg:min-h-svh lg:w-1/2 lg:pb-0">
      <StationMark at={station} />
      <SiteNav active={active} within={within} />
      {/* Over the stage; scrolls away with it. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex justify-between pt-[max(0.75rem,env(safe-area-inset-top))] pr-[max(0.75rem,env(safe-area-inset-right))] pl-[max(0.75rem,env(safe-area-inset-left))] font-mono text-[13px] [view-transition-name:stage-bar] *:pointer-events-auto *:flex *:h-11 *:border *:border-ink *:bg-paper lg:hidden">
        {within ? (
          <Link href={withLocale(locale, "/")} className="items-center px-3.5">
            ← {dict.actions.back}
          </Link>
        ) : (
          <span className="invisible" />
        )}
        <div>
          <LocaleSelect label={dict.footer.language} />
          <ThemeButton names={{ light: dict.palette.light, dark: dict.palette.dark }} />
        </div>
      </div>
      <div className="flex flex-1 flex-col px-5 pt-7 pb-9 sm:px-10 lg:gap-16 lg:px-[clamp(40px,4.5vw,88px)] lg:pt-12 lg:pb-10">
        <div className="w-full flex-1 lg:max-w-[640px]">{children}</div>
        <Footer />
      </div>
      <TabBar active={active} within={within} />
    </main>
  );
}
