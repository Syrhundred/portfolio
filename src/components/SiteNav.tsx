import { LocaleSelect } from "@/components/LocaleSwitcher";
import { StationLink } from "@/components/StationMark";
import { ThemeButton } from "@/components/ThemeToggle";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { withLocale } from "@/i18n/config";
import { getI18n } from "@/i18n/dictionary";

const items = [
  { key: "work", href: "/", to: "home" },
  { key: "projects", href: "/projects", to: projects[0].id },
  { key: "about", href: "/about", to: "about" },
] as const;

export type NavKey = (typeof items)[number]["key"];

/**
 * The bar that stays on screen: the three pages, then CV, language and theme.
 * `active` is passed in; nothing reads the pathname. `within` marks a page
 * inside that section (a case study) rather than the section itself. Phones
 * have `TabBar` instead.
 */
export async function SiteNav({ active, within }: { active?: NavKey; within?: boolean }) {
  const { locale, dict } = await getI18n();

  return (
    <div className="sticky top-0 z-10 hidden justify-between gap-2 border-b border-line bg-paper px-[clamp(40px,4.5vw,88px)] font-mono text-[13px] tracking-[0.5px] lg:flex">
      <nav className="-mx-2.5 flex">
        {items.map(({ key, href, to }) => (
          <StationLink
            key={key}
            to={to}
            href={withLocale(locale, href)}
            aria-current={key === active ? (within ? "true" : "page") : undefined}
            className={`-mb-px flex h-14 items-center border-b-2 px-2.5 whitespace-nowrap transition-colors ${
              key === active
                ? "border-ink text-ink"
                : "border-transparent text-muted hover:text-ink"
            }`}
          >
            {dict.nav[key]}
          </StationLink>
        ))}
      </nav>
      <div className="-mr-2 flex text-muted">
        <a
          href={site.cv}
          target="_blank"
          rel="noreferrer"
          title={dict.actions.cv}
          className="flex min-w-11 items-center justify-center transition-colors hover:text-ink"
        >
          CV
        </a>
        <LocaleSelect label={dict.footer.language} />
        <ThemeButton names={{ light: dict.palette.light, dark: dict.palette.dark }} />
      </div>
    </div>
  );
}
