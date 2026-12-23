/**
 * Structure only — every translatable string lives in `src/i18n/dictionaries`,
 * keyed by `slug`. Adding a case study means extending `CaseSlug`, adding the
 * entry here, giving it an object in `src/lib/desk`, and filling `cases[slug]`
 * in all three dictionaries (TypeScript flags each gap).
 */
export type CaseSlug = "globerce-capital" | "jaryq-lab" | "mindwave";

export type CaseStudy = {
  slug: CaseSlug;
  /** Tech names — identical in every locale. `*NAME*` marks the core of the stack. */
  stack: string;
};

export const work: CaseStudy[] = [
  {
    slug: "globerce-capital",
    stack:
      "*Tauri (Rust)*, *React 18*, *TypeScript*, RTK Query, TanStack Router, React Hook Form, Valibot",
  },
  {
    slug: "jaryq-lab",
    stack:
      "*Next.js*, *React*, Zustand, Pinia, Redux Saga, TanStack Query, RTK Query, Storybook, Chromatic",
  },
  {
    slug: "mindwave",
    stack: "*Nuxt.js*, *TypeScript*, Tailwind CSS, SCSS, Ant Design",
  },
];
