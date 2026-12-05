import type { Dictionary } from "@/i18n/types";

export const en: Dictionary = {
  name: "SYRKHAN MADIYEV",
  role: "FRONTEND DEVELOPER",
  nav: { work: "WORK EXPERIENCE", projects: "PROJECTS", about: "ABOUT" },
  actions: {
    view: "VIEW",
    back: "BACK",
    cv: "CV",
    linkedin: "LINKEDIN",
    copyEmail: "CLICK TO COPY",
    spinGlobe: "← SPIN ME →",
    copied: "COPIED",
  },
  notFound: {
    title: "Not found — Syrkhan Madiyev",
    heading: "LOST? THIS PAGE IS NOT ON THE MAP",
    text: "THERE IS NO PIN FOR THIS ADDRESS. THE WORK IS BACK HOME.",
    home: "BACK HOME",
  },
  casePage: {
    otherCases: "OTHER CASES",
    role: "ROLE",
    stack: "STACK",
    highlights: "WHAT I DID",
    nextProject: "NEXT PROJECT",
  },
  cases: {
    "globerce-capital": {
      company: "GLOBERCE CAPITAL",
      companyAbout: "OUTSOURCING COMPANY FOR FREEDOM BANK",
      project: "CARDKIOSK — CARD ISSUANCE TERMINAL",
      summary: "CARDKIOSK — TAURI, RUST, REACT",
      dates: "JAN 2026 — PRESENT",
      role: "MIDDLE FRONTEND DEVELOPER",
      highlights: [
        "CROSS-PLATFORM KIOSK APP (TAURI + RUST + REACT 18) THAT HANDS A CUSTOMER *A FINISHED CARD IN A SINGLE VISIT*, WITH *NO BRANCH STAFF* IN THE LOOP",
        "THE WHOLE ISSUANCE *RUNS UNATTENDED*: OTP, BIOMETRIC LIVENESS CHECK, DOCUMENT SCAN (REGULA SDK), 3D DESIGN SELECTOR, THEN PRINTING",
        "*EMBOSSER, CARD PRINTER AND CAMERA* DRIVEN FROM THE APP ITSELF — RUST SERIAL-PORT PLUGINS AND MEDIA FOUNDATION",
        "THE RTK QUERY CLIENT IS GENERATED FROM OPENAPI, SO *API TYPES CANNOT DRIFT* FROM THE BACKEND BY HAND; ROUTING ON TANSTACK ROUTER",
        "THE KIOSK *RETURNS ITSELF TO A CLEAN STATE* BETWEEN CUSTOMERS — INACTIVITY AUTO-RESET, JWT SESSIONS, SECURE SINGLE-INSTANCE MODE",
        "*RELEASES CUT THEMSELVES* FROM COMMIT MESSAGES IN GITLAB CI (SEMANTIC-RELEASE); BIOME + LEFTHOOK STOP BAD COMMITS BEFORE CI",
      ],
    },
    "jaryq-lab": {
      company: "JARYQ LAB",
      companyAbout: "OUTSOURCING COMPANY",
      project: "CLIENT WEB APPLICATIONS",
      summary: "NEXT.JS, ZUSTAND, STORYBOOK",
      dates: "AUG 2025 — JAN 2026",
      role: "FRONTEND DEVELOPER",
      highlights: [
        "*SHIPPED AND MAINTAINED CLIENT WEB APPLICATIONS* ON REACT (NEXT.JS) IN AN OUTSOURCING TEAM",
        "*KEPT STATE PREDICTABLE* ACROSS BOTH REACT AND VUE CODEBASES WITH ZUSTAND, REDUX SAGA AND PINIA",
        "*CUT REPEAT NETWORK CALLS* BY SERVING SCREENS FROM THE TANSTACK QUERY / RTK QUERY CACHE",
        "UI REGRESSIONS GOT *CAUGHT IN THE PULL REQUEST* THROUGH STORYBOOK + CHROMATIC SCREENSHOT DIFFS, NOT AFTER RELEASE",
      ],
    },
    mindwave: {
      company: "MINDWAVE",
      companyAbout: "EDUCATIONAL PLATFORM",
      project: "PLATFORM INTERFACES & LANDING PAGES",
      summary: "NUXT.JS, TYPESCRIPT, TAILWINDCSS",
      dates: "AUG 2024 — AUG 2025",
      role: "FRONTEND DEVELOPER",
      highlights: [
        "INTERACTIVE INTERFACES AND RESPONSIVE LANDING PAGES (NUXT.JS, TYPESCRIPT, TAILWINDCSS) THAT *HOLD THEIR LAYOUT FROM PHONE TO DESKTOP*",
        "SEMANTIC HTML AND SCSS KEPT THE PLATFORM *KEYBOARD-NAVIGABLE* AND THE STYLING MAINTAINABLE AS IT GREW",
        "A REUSABLE ANT DESIGN COMPONENT SET WITH CUSTOM ANIMATIONS, SO NEW PAGES WERE *ASSEMBLED FROM EXISTING PARTS* INSTEAD OF RESTYLED",
        "TRIMMED BUNDLE SIZE AND ASSET LOADING SO THE *FIRST SCREEN RENDERED SOONER* ON SLOW CONNECTIONS",
      ],
    },
  },
  about: {
    experience: { one: "{count}+ YEAR", other: "{count}+ YEARS" },
    intro:
      "FRONTEND DEVELOPER WITH *{experience}* OF EXPERIENCE BUILDING *WEB AND DESKTOP APPLICATIONS* — FROM *SELF-SERVICE KIOSKS CONNECTED TO REAL HARDWARE* TO FAST, CAREFUL WEB INTERFACES.",
    fields: [
      { label: "BASED IN", lines: ["ALMATY, KAZAKHSTAN"] },
      {
        label: "EDUCATION",
        lines: [
          "SULEYMAN DEMIREL UNIVERSITY",
          "BACHELOR OF INFORMATION SYSTEMS, 2025",
        ],
      },
      {
        stack: true,
        label: "FRONTEND & DESKTOP",
        lines: ["*REACT 18*, *NEXT.JS*, VUE, NUXT.JS, *TAURI (RUST)*, *TYPESCRIPT*"],
      },
      {
        stack: true,
        label: "STATE & ROUTING",
        lines: [
          "*REDUX TOOLKIT*, RTK QUERY, *TANSTACK QUERY*, TANSTACK ROUTER, ZUSTAND, PINIA",
        ],
      },
      {
        stack: true,
        label: "STYLING & FORMS",
        lines: [
          "*TAILWINDCSS*, SCSS, ANT DESIGN, MATERIAL UI, REACT HOOK FORM, VALIBOT",
        ],
      },
      {
        stack: true,
        label: "HARDWARE & TOOLS",
        lines: [
          "*REGULA SDK*, *SERIAL PORT*, MEDIA FOUNDATION, GITLAB CI/CD, SEMANTIC-RELEASE, STORYBOOK, BIOME",
        ],
      },
      {
        label: "LANGUAGES",
        lines: ["KAZAKH, RUSSIAN — NATIVE", "ENGLISH — UPPER-INTERMEDIATE"],
      },
    ],
    contact: "CONTACT",
  },
  projectsPage: {
    filters: {
      all: "ALL",
      apps: "APPS",
      websites: "WEBSITES",
      other: "OTHER",
    },
    count: { one: "{count} PROJECT", other: "{count} PROJECTS" },
    screenshot: "SCREENSHOT",
    items: {
      seruen: {
        name: "SERUEN",
        type: "iOS APP",
        description:
          "A PRIVATE ACTIVITY CIRCLE: STEPS FROM APPLE HEALTH, STREAKS AND CHEERS FOR THE FEW PEOPLE YOU CARE ABOUT. EXPO + SUPABASE.",
      },
      edukey: {
        name: "EDUKEY",
        type: "WEBSITE",
        description:
          "SITE FOR AN ONLINE UNT PREP COURSE IN 5 SUBJECTS: GRANT CHANCE CALCULATOR, CAREER GUIDANCE, PRACTICE TEST. KAZAKH AND RUSSIAN.",
      },
      ecosystem: {
        name: "ECOSYSTEM",
        type: "OPEN SOURCE",
        description:
          "CLIPBOARD AND FILE SYNC ACROSS LINUX, WINDOWS, MACOS, ANDROID AND IOS OVER THE LAN. RUST CORE, TAURI, EXPO, NOISE-ENCRYPTED PAIRING.",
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
    inquiries: "FOR ALL INQUIRIES PLEASE EMAIL {email}",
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
