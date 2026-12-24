import { ContactSheet } from "@/components/ContactSheet";
import type { NavKey } from "@/components/SiteNav";
import { StationLink } from "@/components/StationMark";
import { projects } from "@/data/projects";
import { phoneHref, site } from "@/data/site";
import { withLocale } from "@/i18n/config";
import { getI18n } from "@/i18n/dictionary";

const tabs = [
  // the computer, the phone and the badge, as on the desk
  { key: "work", href: "/", to: "home", icon: <path d="M3 3.5h18v12H3zM8 20.5h8M12 15.5v5" /> },
  {
    key: "projects",
    href: "/projects",
    to: projects[0].id,
    icon: <path d="M6.5 2.5h11v19h-11zM10.5 18.5h3" />,
  },
  {
    key: "about",
    href: "/about",
    to: "about",
    icon: <path d="M4.5 7.5h15v14h-15zM9 2.5l3 5 3-5M9 17.5h6M10 12.5a2 2 0 1 0 4 0 2 2 0 1 0-4 0" />,
  },
] as const;

const tab =
  "group flex h-full w-full cursor-pointer flex-col items-center justify-center gap-0.5 whitespace-nowrap text-muted aria-[current]:text-ink aria-expanded:text-ink";

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex h-7 w-13 items-center justify-center transition-colors group-aria-[current]:bg-marker group-aria-[current]:text-marker-ink">
      <svg aria-hidden viewBox="0 0 24 24" className="size-[22px] fill-none stroke-current stroke-[1.6]">
        {children}
      </svg>
    </span>
  );
}

/** The menu on phones: at the bottom, where the thumb is. Wide screens have `SiteNav`. */
export async function TabBar({ active, within }: { active?: NavKey; within?: boolean }) {
  const { locale, dict } = await getI18n();

  return (
    <nav
      aria-label={dict.palette.pages}
      className="fixed inset-x-0 bottom-0 z-30 h-bar border-t border-ink bg-paper pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] font-mono text-[min(13px,3.5vw)] leading-tight lg:hidden"
    >
      <ul className="mx-auto grid h-full max-w-[520px] grid-cols-4">
        {tabs.map(({ key, href, to, icon }) => (
          <li key={key}>
            <StationLink
              to={to}
              href={withLocale(locale, href)}
              aria-current={key === active ? (within ? "true" : "page") : undefined}
              className={tab}
            >
              <Icon>{icon}</Icon>
              {dict.nav[key]}
            </StationLink>
          </li>
        ))}
        <li>
          <ContactSheet
            className={tab}
            email={site.email}
            text={{
              title: dict.about.contact,
              close: dict.actions.close,
              copy: dict.palette.copyEmail,
              copied: dict.actions.copied,
            }}
            links={[
              { label: site.phone, href: phoneHref },
              { label: dict.actions.linkedin, href: site.linkedin },
              { label: "GITHUB", href: site.github },
              { label: dict.footer.cv, href: site.cv },
            ]}
          >
            <Icon>
              <path d="M2.5 5h19v14h-19zM2.5 5.5l9.5 8 9.5-8" />
            </Icon>
            {dict.about.contact}
          </ContactSheet>
        </li>
      </ul>
    </nav>
  );
}
