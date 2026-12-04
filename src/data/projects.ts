/**
 * Structure only — name, type label and description live in
 * `src/i18n/dictionaries`, keyed by `id`.
 */
export type ProjectCategory = "apps" | "websites" | "other";

export type ProjectId =
  | "seruen"
  | "edukey"
  | "ecosystem";

export type Project = {
  id: ProjectId;
  category: ProjectCategory;
  year: string;
  /**
   * Fallback cover in /public, ~1200×816. Projects with a designed, animated
   * cover get a branch in `ProjectCover` instead.
   */
  image?: string;
  href?: string;
};

export const projects: Project[] = [
  {
    id: "seruen",
    category: "apps",
    year: "2026",
    href: "https://apps.apple.com/app/seruen/id6823967561",
  },
  {
    id: "edukey",
    category: "websites",
    year: "2026",
    href: "https://edukey.kz/",
  },
  {
    id: "ecosystem",
    category: "apps",
    year: "2026",
    href: "https://github.com/Syrhundred/ecosystem",
  },
];
