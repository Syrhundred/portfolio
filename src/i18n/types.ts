import type { ProjectId } from "@/data/projects";
import type { CaseSlug } from "@/data/work";

/** CLDR plural categories; `other` is the required fallback. */
export type PluralForms = Partial<Record<Intl.LDMLPluralRule, string>> & {
  other: string;
};

export type CaseText = {
  company: string;
  /** What the company is, e.g. "OUTSOURCING COMPANY". */
  companyAbout: string;
  project: string;
  summary: string;
  dates: string;
  role: string;
  /** `*PHRASE*` marks the key phrase of a line (rendered by `Rich`). */
  highlights: string[];
};

export type Dictionary = {
  /**
   * Displayed name. Kept in Latin in every locale — replace with the Cyrillic
   * spelling in `ru`/`kk` if you prefer it.
   */
  name: string;
  role: string;
  nav: { work: string; projects: string; about: string };
  actions: {
    view: string;
    back: string;
    cv: string;
    linkedin: string;
    /** Shown on hover over the email link, which copies the address. */
    copyEmail: string;
    /** Under the header globe until the visitor first drags it. */
    spinGlobe: string;
    /** Shown in place of the email for a moment after copying. */
    copied: string;
  };
  /** The 404 page. `title` is the browser tab title. */
  notFound: {
    title: string;
    heading: string;
    text: string;
    home: string;
  };
  casePage: {
    /** After "← →": the arrow keys switch case studies. */
    otherCases: string;
    role: string;
    stack: string;
    highlights: string;
    nextProject: string;
  };
  cases: Record<CaseSlug, CaseText>;
  about: {
    /** `*PHRASE*` marks key phrases (rendered by `Rich`). */
    /** Years since the first job, e.g. "2+ YEARS"; `{count}` is substituted. */
    experience: PluralForms;
    /** "{experience}" is substituted, then `*…*` is highlighted. */
    intro: string;
    /**
     * `stack: true` renders the single line as tech chips (`StackField`);
     * `*NAME*` marks the core technologies.
     */
    fields: { label: string; lines: string[]; stack?: boolean }[];
    contact: string;
  };
  projectsPage: {
    filters: { all: string; apps: string; websites: string; other: string };
    /** "{count} PROJECTS" — `{count}` is substituted. */
    count: PluralForms;
    screenshot: string;
    items: Record<ProjectId, { name: string; type: string; description: string }>;
  };
  /** The ⌘K command palette. `label` names the dialog for screen readers. */
  palette: {
    /** One-time hint on desktop; "{keys}" becomes ⌘K or CTRL K. */
    nudge: string;
    label: string;
    open: string;
    placeholder: string;
    empty: string;
    pages: string;
    actions: string;
    copyEmail: string;
    light: string;
    dark: string;
    hint: string;
  };
  footer: {
    /** "{email}" is substituted. */
    inquiries: string;
    cv: string;
    language: string;
    theme: { label: string; light: string; dark: string };
  };
  meta: {
    home: { title: string; description: string };
    about: string;
    projects: string;
    /** "{company}" is substituted. */
    case: string;
  };
};
