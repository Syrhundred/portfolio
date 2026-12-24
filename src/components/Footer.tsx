import { CommandPalette, type PaletteItem } from "@/components/CommandPalette";
import { CopyEmail } from "@/components/CopyEmail";
import { OutlineButton, outlineButton } from "@/components/OutlineButton";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";
import { phoneHref, site } from "@/data/site";
import { projects } from "@/data/projects";
import { work } from "@/data/work";
import { localeNames, locales, withLocale } from "@/i18n/config";
import { getI18n } from "@/i18n/dictionary";

/** So "kaz" or "рус" finds a language whatever the page's locale. */
const languageWords = {
  en: "english английский ағылшын",
  ru: "russian русский орыс",
  kk: "kazakh казахский қазақ",
} as const;

/**
 * Contacts and settings under every page. Phones have both elsewhere (the
 * contact tab, the buttons on the stage), so there only the palette is left.
 */
export async function Footer() {
  const { locale, dict } = await getI18n();
  const p = dict.palette;

  const items: PaletteItem[] = [
    ...(
      [
        ["work", "/"],
        ["projects", "/projects"],
        ["about", "/about"],
      ] as const
    ).map(([key, path]) => ({
      id: `page-${key}`,
      group: p.pages,
      label: dict.nav[key],
      keywords: key,
      action: { kind: "go", href: withLocale(locale, path) } as const,
    })),
    ...work.map(({ slug }) => ({
      id: `case-${slug}`,
      group: dict.nav.work,
      label: dict.cases[slug].company,
      detail: dict.cases[slug].project,
      action: { kind: "go", href: withLocale(locale, `/work/${slug}`) } as const,
    })),
    ...projects.flatMap(({ id, href }) =>
      href
        ? [
            {
              id: `project-${id}`,
              group: dict.nav.projects,
              label: dict.projectsPage.items[id].name,
              detail: dict.projectsPage.items[id].type,
              action: { kind: "open", href } as const,
            },
          ]
        : [],
    ),
    {
      id: "copy-email",
      group: p.actions,
      label: p.copyEmail,
      detail: site.email.toUpperCase(),
      keywords: "email mail",
      action: { kind: "copy", value: site.email },
    },
    { id: "theme-light", group: p.actions, label: p.light, keywords: "theme light", action: { kind: "theme", theme: "light" } },
    { id: "theme-dark", group: p.actions, label: p.dark, keywords: "theme dark", action: { kind: "theme", theme: "dark" } },
    ...locales.map((l) => ({
      id: `locale-${l}`,
      group: p.actions,
      label: localeNames[l],
      detail: l.toUpperCase(),
      keywords: `language язык тіл ${languageWords[l]}`,
      action: { kind: "locale", locale: l } as const,
    })),
    { id: "cv", group: p.actions, label: dict.footer.cv, keywords: "cv resume pdf", action: { kind: "open", href: site.cv } },
    { id: "linkedin", group: p.actions, label: dict.actions.linkedin, action: { kind: "open", href: site.linkedin } },
    { id: "github", group: p.actions, label: "GITHUB", action: { kind: "open", href: site.github } },
  ];
  return (
    <footer className="flex max-w-[640px] flex-col gap-5 font-mono text-[14px] text-muted lg:border-t-2 lg:border-ink lg:pt-6">
      <h2 className="hidden text-[13px] tracking-[0.5px] lg:block">{dict.about.contact}</h2>
      <div className="hidden flex-wrap gap-2 lg:flex">
        <CopyEmail
          email={site.email}
          hint={dict.actions.copyEmail}
          copied={dict.actions.copied}
          className={outlineButton}
        />
        <OutlineButton href={site.linkedin}>{dict.actions.linkedin}</OutlineButton>
        <OutlineButton href={site.cv}>{dict.actions.cv}</OutlineButton>
      </div>
      <a href={phoneHref} className="hidden h-11 w-fit items-center transition-colors hover:text-ink lg:flex">
        {site.phone}
      </a>
      <div className="flex flex-wrap items-center justify-between gap-x-6 lg:-mt-4">
        <div className="hidden lg:contents">
          <LocaleSwitcher label={dict.footer.language} />
          <ThemeToggle
            label={dict.footer.theme.label}
            names={{ light: dict.footer.theme.light, dark: dict.footer.theme.dark }}
          />
        </div>
        <CommandPalette
          items={items}
          text={{
            label: p.label,
            open: p.open,
            placeholder: p.placeholder,
            empty: p.empty,
            hint: p.hint,
            nudge: p.nudge,
            copied: dict.actions.copied,
          }}
        />
      </div>
    </footer>
  );
}
