import { StationLink } from "@/components/StationMark";
import { projects } from "@/data/projects";
import { withLocale } from "@/i18n/config";
import { getI18n } from "@/i18n/dictionary";

const items = [
  { key: "work", href: "/", to: "home" },
  { key: "projects", href: "/projects", to: projects[0].id },
  { key: "about", href: "/about", to: "about" },
] as const;

export type NavKey = (typeof items)[number]["key"];

/** The three pages. `active` is passed in; nothing reads the pathname. */
export async function SiteNav({ active }: { active?: NavKey }) {
  const { locale, dict } = await getI18n();

  return (
    <nav className="flex flex-wrap gap-x-6 gap-y-1 font-mono text-[12px] tracking-[0.5px]">
      {items.map(({ key, href, to }) => (
        <StationLink
          key={key}
          to={to}
          href={withLocale(locale, href)}
          aria-current={key === active ? "page" : undefined}
          className={`flex min-h-8 items-center border-b-2 transition-colors ${
            key === active
              ? "border-ink text-ink"
              : "border-transparent text-muted hover:text-ink"
          }`}
        >
          {dict.nav[key]}
        </StationLink>
      ))}
    </nav>
  );
}
