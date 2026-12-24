import type { Dictionary } from "@/i18n/types";

export const en: Dictionary = {
  name: "Syrkhan Madiyev",
  role: "Frontend developer",
  workTitle: "WORK EXPERIENCE",
  nav: { work: "WORK", projects: "PROJECTS", about: "ABOUT" },
  actions: {
    view: "VIEW",
    back: "BACK",
    cv: "CV",
    linkedin: "LINKEDIN",
    copyEmail: "CLICK TO COPY",
    stage: "A desk in 3D. The objects on it open the pages of this site; drag to look around",
    spinGlobe: "← SPIN ME →",
    copied: "COPIED",
    close: "CLOSE",
  },
  room: {
    impala: "1967 Chevrolet Impala. Yes, because of Supernatural",
    mug: "Coffee or tea, always on the desk",
    turntable: "On repeat: Kanye West and hip-hop",
    cards: "Pick a card",
    figure: "Watches over the code",
    statue: "Best developer in a supporting role",
    gamepad: "Favourite game: Red Dead Redemption 2",
    window: "The mountains above Almaty",
    films: "Movie night: Tarantino, Scorsese, Nolan",
    concert: "Saw Ye live in Istanbul",
    hero: "One of my favourite shows: Invincible",
    kyzylorda: "Originally from Kyzylorda, now living in Almaty",
    western: "Favourite game: Red Dead Redemption 2",
    barca: "Favourite club: FC Barcelona. Visca Barça!",
    map: "From Kyzylorda to Almaty, Istanbul, Cappadocia and across the US",
    race: "Race day, number 402",
    medals: "Three finish lines so far: 10, 21 and 42 km",
    diploma: "Bachelor of Information Systems, 2025",
  },
  notFound: {
    title: "Not found — Syrkhan Madiyev",
    heading: "Lost? This page is not on the map",
    text: "There is no pin for this address. The work is back home.",
    home: "BACK HOME",
  },
  casePage: {
    otherCases: "OTHER CASES",
    role: "ROLE",
    stack: "STACK",
    highlights: "WHAT I DID",
    dates: "DATES",
    prevProject: "PREVIOUS PROJECT",
    nextProject: "NEXT PROJECT",
  },
  cases: {
    "globerce-capital": {
      company: "Globerce Capital",
      companyAbout: "Outsourcing company for Freedom Bank",
      project: "CardKiosk — card issuance terminal",
      summary: "CardKiosk — Tauri, Rust, React",
      dates: "Jan 2026 — present",
      role: "Middle frontend developer",
      highlights: [
        "Cross-platform kiosk app (Tauri + Rust + React 18) that hands a customer *a finished card in a single visit*, with *no branch staff* in the loop",
        "The whole issuance *runs unattended*: OTP, biometric liveness check, document scan (Regula SDK), 3D design selector, then printing",
        "*Embosser, card printer and camera* driven from the app itself — Rust serial-port plugins and Media Foundation",
        "The RTK Query client is generated from OpenAPI, so *API types cannot drift* from the backend by hand; routing on TanStack Router",
        "The kiosk *returns itself to a clean state* between customers — inactivity auto-reset, JWT sessions, secure single-instance mode",
        "*Releases cut themselves* from commit messages in GitLab CI (semantic-release); Biome + Lefthook stop bad commits before CI",
      ],
    },
    "jaryq-lab": {
      company: "Jaryq Lab",
      companyAbout: "Outsourcing company",
      project: "Client web applications",
      summary: "Next.js, Zustand, Storybook",
      dates: "Aug 2025 — Jan 2026",
      role: "Frontend developer",
      highlights: [
        "*Shipped and maintained client web applications* on React (Next.js) in an outsourcing team",
        "*Kept state predictable* across both React and Vue codebases with Zustand, Redux Saga and Pinia",
        "*Cut repeat network calls* by serving screens from the TanStack Query / RTK Query cache",
        "UI regressions got *caught in the pull request* through Storybook + Chromatic screenshot diffs, not after release",
      ],
    },
    mindwave: {
      company: "Mindwave",
      companyAbout: "Educational platform",
      project: "Platform interfaces & landing pages",
      summary: "Nuxt.js, TypeScript, Tailwind CSS",
      dates: "Aug 2024 — Aug 2025",
      role: "Frontend developer",
      highlights: [
        "Interactive interfaces and responsive landing pages (Nuxt.js, TypeScript, Tailwind CSS) that *hold their layout from phone to desktop*",
        "Semantic HTML and SCSS kept the platform *keyboard-navigable* and the styling maintainable as it grew",
        "A reusable Ant Design component set with custom animations, so new pages were *assembled from existing parts* instead of restyled",
        "Trimmed bundle size and asset loading so the *first screen rendered sooner* on slow connections",
      ],
    },
  },
  about: {
    experience: { one: "{count}+ year", other: "{count}+ years" },
    intro:
      "Frontend developer with *{experience}* of experience building *web and desktop applications* — from *self-service kiosks connected to real hardware* to fast, careful web interfaces.",
    fields: [
      { label: "BASED IN", lines: ["Almaty, Kazakhstan"] },
      {
        label: "EDUCATION",
        lines: [
          "Suleyman Demirel University",
          "Bachelor of Information Systems, 2025",
        ],
      },
      {
        stack: true,
        label: "FRONTEND & DESKTOP",
        lines: ["*React 18*, *Next.js*, Vue, Nuxt.js, *Tauri (Rust)*, *TypeScript*"],
      },
      {
        stack: true,
        label: "STATE & ROUTING",
        lines: [
          "*Redux Toolkit*, RTK Query, *TanStack Query*, TanStack Router, Zustand, Pinia",
        ],
      },
      {
        stack: true,
        label: "STYLING & FORMS",
        lines: [
          "*Tailwind CSS*, SCSS, Ant Design, Material UI, React Hook Form, Valibot",
        ],
      },
      {
        stack: true,
        label: "HARDWARE & TOOLS",
        lines: [
          "*Regula SDK*, *Serial Port*, Media Foundation, GitLab CI/CD, semantic-release, Storybook, Biome",
        ],
      },
      {
        label: "LANGUAGES",
        lines: ["Kazakh, Russian — native", "English — upper-intermediate"],
      },
    ],
    contact: "CONTACT",
  },
  projectsPage: {
    screenshot: "SCREENSHOT",
    items: {
      seruen: {
        name: "Seruen",
        type: "iOS app",
        description:
          "A private activity circle: steps from Apple Health, streaks and cheers for the few people you care about. Expo + Supabase.",
      },
      edukey: {
        name: "EduKey",
        type: "Website",
        description:
          "Site for an online UNT prep course in 5 subjects: grant chance calculator, career guidance, practice test. Kazakh and Russian.",
      },
      ecosystem: {
        name: "Ecosystem",
        type: "Open source",
        description:
          "Clipboard and file sync across Linux, Windows, macOS, Android and iOS over the LAN. Rust core, Tauri, Expo, Noise-encrypted pairing.",
      },
    },
  },
  palette: {
    nudge: "PRESS {keys} TO JUMP ANYWHERE",
    label: "Quick menu",
    open: "QUICK MENU",
    placeholder: "JUMP TO…",
    empty: "NOTHING FOUND",
    pages: "PAGES",
    actions: "ACTIONS",
    copyEmail: "COPY EMAIL",
    light: "LIGHT THEME",
    dark: "DARK THEME",
    hint: "↑↓ MOVE · ENTER OPEN · ESC CLOSE",
  },
  footer: {
    cv: "CV.PDF",
    language: "Language",
    theme: { label: "Theme", light: "LIGHT", dark: "DARK" },
  },
  meta: {
    home: {
      title: "Syrkhan Madiyev — Frontend Developer",
      description:
        "Frontend developer building web and desktop applications — from self-service kiosks to fast, careful web interfaces.",
    },
    about: "About — Syrkhan Madiyev",
    projects: "Projects — Syrkhan Madiyev",
    case: "{company} — Syrkhan Madiyev",
  },
};
