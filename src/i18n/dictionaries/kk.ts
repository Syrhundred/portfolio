import type { Dictionary } from "@/i18n/types";

export const kk: Dictionary = {
  // Latin, as on the English page. Replace with "СЫРХАН МӘДИЕВ" if you prefer.
  name: "Syrkhan Madiyev",
  role: "Фронтенд-әзірлеуші",
  workTitle: "ЖҰМЫС ТӘЖІРИБЕСІ",
  nav: { work: "ТӘЖІРИБЕ", projects: "ЖОБАЛАР", about: "МЕН ТУРАЛЫ" },
  actions: {
    view: "КӨРУ",
    back: "АРТҚА",
    cv: "ТҮЙІНДЕМЕ",
    linkedin: "LINKEDIN",
    copyEmail: "КӨШІРУ ҮШІН БАСЫҢЫЗ",
    stage: "3D жұмыс үстелі. Үстіндегі заттар сайт беттерін ашады; айналаға қарау үшін сүйреңіз",
    spinGlobe: "← МЕНІ АЙНАЛДЫР →",
    copied: "КӨШІРІЛДІ",
    close: "ЖАБУ",
  },
  room: {
    impala: "1967 жылғы Chevrolet Impala. Иә, Supernatural үшін",
    mug: "Кофе не шай — үстелде әрқашан бар",
    turntable: "Қайта-қайта тыңдаймын: Канье Уэст пен хип-хоп",
    cards: "Картаны таңдаңыз",
    figure: "Кодты күзетіп отыр",
    statue: "Екінші пландағы үздік әзірлеуші",
    gamepad: "Сүйікті ойыным: Red Dead Redemption 2",
    window: "Алматы таулары",
    films: "Кино кеші: Тарантино, Скорсезе, Нолан",
    concert: "Канье Уэстің Стамбулдағы концерті",
    hero: "Сүйікті сериалдарымның бірі: Invincible",
    kyzylorda: "Қызылордаданмын, қазір Алматыда тұрып, жұмыс істеймін",
    western: "Сүйікті ойыным: Red Dead Redemption 2",
    barca: "Сүйікті клубым — «Барселона». Visca Barça!",
    map: "Қызылордадан Алматыға, Стамбулға, Каппадокияға және АҚШ қалаларына",
    race: "Жарыс күні, 402 нөмір",
    medals: "Үш мәреге жеттім: 10, 21 және 42 км",
    diploma: "Ақпараттық жүйелер бакалавры, 2025",
  },
  notFound: {
    title: "Бет табылмады — Syrkhan Madiyev",
    heading: "Адасып қалдыңыз ба? Бұл бет картада жоқ",
    text: "Бұл мекенжайға белгі жоқ. Барлық жұмыстар — басты бетте.",
    home: "БАСТЫ БЕТКЕ",
  },
  casePage: {
    otherCases: "БАСҚА КЕЙСТЕР",
    role: "ЛАУАЗЫМЫ",
    stack: "СТЕК",
    highlights: "АТҚАРҒАН ЖҰМЫСТАР",
    dates: "КЕЗЕҢ",
    prevProject: "АЛДЫҢҒЫ ЖОБА",
    nextProject: "КЕЛЕСІ ЖОБА",
  },
  cases: {
    "globerce-capital": {
      company: "Globerce Capital",
      companyAbout: "Freedom Bank-тің аутсорс компаниясы",
      project: "CardKiosk — карта шығару терминалы",
      summary: "CardKiosk — Tauri, Rust, React",
      dates: "Қаң 2026 — қазірге дейін",
      role: "Middle фронтенд-әзірлеуші",
      highlights: [
        "Киоск қосымшасы (Tauri + Rust + React 18): клиент *бір келгенде дайын карта алады*, *бөлімше қызметкерінсіз*",
        "Бүкіл шығару *операторсыз өтеді*: OTP, биометриялық тірілікті тексеру, құжатты сканерлеу (Regula SDK), дизайнды 3D таңдау және басып шығару",
        "*Эмбоссер, карта принтері мен камера* қосымшаның өзінен басқарылады — Rust serial-port плагиндері және Media Foundation",
        "RTK Query клиенті OpenAPI-дан генерацияланады, сондықтан *типтер бэкендтен қолмен ажырамайды*; маршруттау — TanStack Router",
        "Киоск клиенттер арасында *өзін бастапқы күйге қайтарады* — әрекетсіздік бойынша автоматты қалпына келтіру, JWT сессиялары, қорғалған жалғыз дана режимі",
        "Релиздер GitLab CI-да *commit хабарламаларынан жиналады* (semantic-release); Biome + Lefthook нашар коммиттерді CI-ға дейін тоқтатады",
      ],
    },
    "jaryq-lab": {
      company: "Jaryq Lab",
      companyAbout: "Аутсорс компаниясы",
      project: "Клиенттік веб қосымшалар",
      summary: "Next.js, Zustand, Storybook",
      dates: "Там 2025 — қаң 2026",
      role: "Фронтенд-әзірлеуші",
      highlights: [
        "Аутсорс командасында React (Next.js) негізіндегі *клиенттік веб қосымшаларды шығардым және қолдадым*",
        "React және Vue код базаларының екеуінде де *күй болжамды болып қалды*: Zustand, Redux Saga, Pinia",
        "Экрандарды TanStack Query / RTK Query кэшінен беріп, *қайталанатын сұрауларды азайттым*",
        "UI регрессиялары релизден кейін емес, *pull request ішінде* Storybook + Chromatic скриншот-диффтері арқылы ұсталды",
      ],
    },
    mindwave: {
      company: "Mindwave",
      companyAbout: "Білім беру платформасы",
      project: "Платформа интерфейстері мен лендингтер",
      summary: "Nuxt.js, TypeScript, Tailwind CSS",
      dates: "Там 2024 — там 2025",
      role: "Фронтенд-әзірлеуші",
      highlights: [
        "Интерактивті интерфейстер мен бейімделген лендингтер (Nuxt.js, TypeScript, Tailwind CSS) — *телефоннан десктопқа дейін пішінін сақтайды*",
        "Семантикалық HTML және SCSS платформаны *пернетақтадан қолжетімді*, стильдерді қолдауға ыңғайлы етіп ұстады",
        "Ant Design негізіндегі қайта пайдаланылатын компоненттер жиыны мен өзіндік анимациялар: жаңа беттер *дайын бөлшектерден жиналды*",
        "Бандл көлемі мен ресурс жүктеуін азайтып, баяу байланыста *бірінші экран тезірек шығатын* еттім",
      ],
    },
  },
  about: {
    experience: { other: "{count} жылдан астам" },
    intro:
      "*{experience}* тәжірибесі бар фронтенд-әзірлеуші. *Веб және десктоп қосымшалар* жасаймын — *нақты жабдыққа қосылған өзіне-өзі қызмет көрсету киосктерінен* бастап жылдам да мұқият веб интерфейстерге дейін.",
    fields: [
      { label: "ОРНАЛАСҚАН ЖЕРІ", lines: ["Алматы, Қазақстан"] },
      {
        label: "БІЛІМІ",
        lines: [
          "Сүлейман Демирель университеті",
          "Ақпараттық жүйелер бакалавры, 2025",
        ],
      },
      {
        stack: true,
        label: "ФРОНТЕНД ЖӘНЕ ДЕСКТОП",
        lines: ["*React 18*, *Next.js*, Vue, Nuxt.js, *Tauri (Rust)*, *TypeScript*"],
      },
      {
        stack: true,
        label: "КҮЙ ЖӘНЕ МАРШРУТТАУ",
        lines: [
          "*Redux Toolkit*, RTK Query, *TanStack Query*, TanStack Router, Zustand, Pinia",
        ],
      },
      {
        stack: true,
        label: "СТИЛЬДЕР ЖӘНЕ ФОРМАЛАР",
        lines: [
          "*Tailwind CSS*, SCSS, Ant Design, Material UI, React Hook Form, Valibot",
        ],
      },
      {
        stack: true,
        label: "ЖАБДЫҚ ЖӘНЕ ҚҰРАЛДАР",
        lines: [
          "*Regula SDK*, *Serial Port*, Media Foundation, GitLab CI/CD, semantic-release, Storybook, Biome",
        ],
      },
      {
        label: "ТІЛДЕР",
        lines: [
          "Қазақша, орысша — ана тілі",
          "Ағылшынша — upper-intermediate",
        ],
      },
    ],
    contact: "БАЙЛАНЫС",
  },
  projectsPage: {
    screenshot: "СКРИНШОТ",
    items: {
      seruen: {
        name: "Seruen",
        type: "iOS қосымшасы",
        description:
          "Жабық белсенділік шеңбері: Apple Health-тан қадамдар, тізбектер және жақын адамдардың қолдауы. Expo + Supabase.",
      },
      edukey: {
        name: "EduKey",
        type: "Сайт",
        description:
          "ҰБТ-ға 5 пәннен дайындайтын онлайн курс сайты: грантқа түсу мүмкіндігін есептеу, профориентация, сынақ тест. Қазақ және орыс тілдерінде.",
      },
      ecosystem: {
        name: "Ecosystem",
        type: "Open source",
        description:
          "Linux, Windows, macOS, Android және iOS арасында жергілікті желі арқылы алмасу буфері мен файлдарды синхрондау. Rust ядросы, Tauri, Expo, Noise шифрлауы.",
      },
    },
  },
  palette: {
    nudge: "КЕЗ КЕЛГЕН ЖЕРГЕ ӨТУ ҮШІН {keys} БАСЫҢЫЗ",
    label: "Жылдам мәзір",
    open: "ЖЫЛДАМ МӘЗІР",
    placeholder: "ҚАЙДА ӨТУ…",
    empty: "ЕШТЕҢЕ ТАБЫЛМАДЫ",
    pages: "БЕТТЕР",
    actions: "ӘРЕКЕТТЕР",
    copyEmail: "ПОШТАНЫ КӨШІРУ",
    light: "АШЫҚ ТАҚЫРЫП",
    dark: "ҚАРАҢҒЫ ТАҚЫРЫП",
    hint: "↑↓ ТАҢДАУ · ENTER АШУ · ESC ЖАБУ",
  },
  footer: {
    cv: "CV.PDF",
    language: "Тіл",
    theme: { label: "Тақырып", light: "АШЫҚ", dark: "ҚАРАҢҒЫ" },
  },
  meta: {
    home: {
      title: "Syrkhan Madiyev — Фронтенд-әзірлеуші",
      description:
        "Фронтенд-әзірлеуші: веб және десктоп қосымшалар — өзіне-өзі қызмет көрсету киосктерінен бастап жылдам да мұқият веб интерфейстерге дейін.",
    },
    about: "Мен туралы — Syrkhan Madiyev",
    projects: "Жобалар — Syrkhan Madiyev",
    case: "{company} — Syrkhan Madiyev",
  },
};
