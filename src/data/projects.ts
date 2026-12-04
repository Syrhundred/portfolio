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
  /** Path in /public, e.g. "/images/projects/my-app.png" */
  image?: string;
  /** Square app icon / logo mark in /public, shown next to the name. */
  logo?: string;
  href?: string;
};

// project-4…6 are still placeholders.
export const projects: Project[] = [
  {
    id: "seruen",
    category: "apps",
    year: "2026",
    image: "/images/projects/seruen.png",
    logo: "/images/projects/seruen-logo.png",
    href: "https://apps.apple.com/app/seruen/id6823967561",
  },
  {
    id: "edukey",
    category: "websites",
    year: "2026",
    image: "/images/projects/edukey.png",
    logo: "/images/projects/edukey-logo.png",
    href: "https://edukey.kz/",
  },
  {
    id: "ecosystem",
    category: "apps",
    year: "2026",
    image: "/images/projects/ecosystem.png",
    logo: "/images/projects/ecosystem-logo.png",
    href: "https://github.com/Syrhundred/ecosystem",
  },
  { id: "project-4", category: "apps", year: "2025" },
  { id: "project-5", category: "websites", year: "2025" },
  { id: "project-6", category: "other", year: "2024" },
];
