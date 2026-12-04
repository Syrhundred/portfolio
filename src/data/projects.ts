/**
 * Structure only — name, type label and description live in
 * `src/i18n/dictionaries`, keyed by `id`.
 */
export type ProjectCategory = "apps" | "websites" | "other";

export type ProjectId =
  | "seruen"
  | "edukey"
  | "ecosystem"
  | "project-4"
  | "project-5"
  | "project-6";

export type Project = {
  id: ProjectId;
  category: ProjectCategory;
  year: string;
  /** Cover in /public: the project's logo on its brand colour, ~1200×816. */
  image?: string;
  href?: string;
};

// project-4…6 are still placeholders.
export const projects: Project[] = [
  {
    id: "seruen",
    category: "apps",
    year: "2026",
    image: "/images/projects/seruen-cover.png",
    href: "https://apps.apple.com/app/seruen/id6823967561",
  },
  {
    id: "edukey",
    category: "websites",
    year: "2026",
    image: "/images/projects/edukey-cover.png",
    href: "https://edukey.kz/",
  },
  {
    id: "ecosystem",
    category: "apps",
    year: "2026",
    image: "/images/projects/ecosystem-cover.png",
    href: "https://github.com/Syrhundred/ecosystem",
  },
  { id: "project-4", category: "apps", year: "2025" },
  { id: "project-5", category: "websites", year: "2025" },
  { id: "project-6", category: "other", year: "2024" },
];
