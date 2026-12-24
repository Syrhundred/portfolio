import type { Dictionary } from "@/i18n/types";

export const ru: Dictionary = {
  // Latin, as on the English page. Replace with "СЫРХАН МАДИЕВ" if you prefer.
  name: "Syrkhan Madiyev",
  role: "Фронтенд-разработчик",
  workTitle: "ОПЫТ РАБОТЫ",
  nav: { work: "ОПЫТ", projects: "ПРОЕКТЫ", about: "ОБО МНЕ" },
  actions: {
    view: "СМОТРЕТЬ",
    back: "НАЗАД",
    cv: "РЕЗЮМЕ",
    linkedin: "LINKEDIN",
    copyEmail: "НАЖМИТЕ, ЧТОБЫ СКОПИРОВАТЬ",
    stage: "Рабочий стол в 3D. Предметы на нём открывают страницы сайта; потяните, чтобы осмотреться",
    spinGlobe: "← ПОКРУТИ МЕНЯ →",
    copied: "СКОПИРОВАНО",
    close: "ЗАКРЫТЬ",
  },
  room: {
    impala: "Chevrolet Impala 1967 года. Да, из-за «Сверхъестественного»",
    mug: "Кофе или чай — всегда на столе",
    turntable: "На повторе: Канье Уэст и хип-хоп",
    cards: "Выберите карту",
    figure: "Присматривает за кодом",
    statue: "Лучший разработчик второго плана",
    gamepad: "Любимая игра: Red Dead Redemption 2",
    window: "Горы над Алматы",
    films: "Вечер кино: Тарантино, Скорсезе, Нолан",
    concert: "Концерт Канье Уэста в Стамбуле",
    hero: "Один из любимых сериалов: «Неуязвимый»",
    kyzylorda: "Родом из Кызылорды, живу и работаю в Алматы",
    western: "Любимая игра: Red Dead Redemption 2",
    barca: "Любимый клуб — «Барселона». Visca Barça!",
    map: "Из Кызылорды — в Алматы, Стамбул, Каппадокию и по городам США",
    race: "Забег, номер 402",
    medals: "На счету три дистанции: 10, 21 и 42 км",
    diploma: "Бакалавр информационных систем, 2025",
  },
  notFound: {
    title: "Страница не найдена — Syrkhan Madiyev",
    heading: "Заблудились? Этой страницы нет на карте",
    text: "Для этого адреса нет метки. Все работы — на главной.",
    home: "НА ГЛАВНУЮ",
  },
  casePage: {
    otherCases: "ДРУГИЕ КЕЙСЫ",
    role: "ДОЛЖНОСТЬ",
    stack: "СТЕК",
    highlights: "ЧТО Я ДЕЛАЛ",
    dates: "ПЕРИОД",
    prevProject: "ПРЕДЫДУЩИЙ ПРОЕКТ",
    nextProject: "СЛЕДУЮЩИЙ ПРОЕКТ",
  },
  cases: {
    "globerce-capital": {
      company: "Globerce Capital",
      companyAbout: "Аутсорс-компания Freedom Bank",
      project: "CardKiosk — терминал выпуска карт",
      summary: "CardKiosk — Tauri, Rust, React",
      dates: "Янв 2026 — сейчас",
      role: "Middle фронтенд-разработчик",
      highlights: [
        "Киоск-приложение (Tauri + Rust + React 18): клиент получает *готовую карту за один визит*, *без сотрудника отделения*",
        "Весь выпуск проходит *без оператора*: OTP, биометрическая проверка живости, сканирование документа (Regula SDK), 3D-выбор дизайна и печать",
        "*Эмбоссер, принтер карт и камера* управляются из самого приложения — Rust-плагины serial-port и Media Foundation",
        "Клиент RTK Query генерируется из OpenAPI, поэтому *типы не расходятся с бэкендом* вручную; маршрутизация на TanStack Router",
        "Киоск *сам возвращается в исходное состояние* между клиентами — автосброс по бездействию, JWT-сессии, защищённый режим одного экземпляра",
        "*Релизы собираются из commit-сообщений* в GitLab CI (semantic-release); Biome + Lefthook отсекают плохие коммиты до CI",
      ],
    },
    "jaryq-lab": {
      company: "Jaryq Lab",
      companyAbout: "Аутсорс-компания",
      project: "Клиентские веб-приложения",
      summary: "Next.js, Zustand, Storybook",
      dates: "Авг 2025 — янв 2026",
      role: "Фронтенд-разработчик",
      highlights: [
        "*Выпускал и поддерживал клиентские веб-приложения* на React (Next.js) в аутсорс-команде",
        "*Состояние оставалось предсказуемым* и в React-, и в Vue-кодовых базах: Zustand, Redux Saga, Pinia",
        "*Сократил повторные запросы*, отдавая экраны из кеша TanStack Query / RTK Query",
        "Регрессии UI *ловились в pull request* по скриншот-диффам Storybook + Chromatic, а не после релиза",
      ],
    },
    mindwave: {
      company: "Mindwave",
      companyAbout: "Образовательная платформа",
      project: "Интерфейсы платформы и лендинги",
      summary: "Nuxt.js, TypeScript, Tailwind CSS",
      dates: "Авг 2024 — авг 2025",
      role: "Фронтенд-разработчик",
      highlights: [
        "Интерактивные интерфейсы и адаптивные лендинги (Nuxt.js, TypeScript, Tailwind CSS), *держащие вёрстку от телефона до десктопа*",
        "Семантичный HTML и SCSS сохранили платформу *доступной с клавиатуры*, а стили — поддерживаемыми по мере роста",
        "Набор переиспользуемых компонентов на Ant Design с кастомными анимациями: новые страницы *собирались из готовых частей*",
        "Уменьшил вес бандла и загрузку ресурсов, чтобы *первый экран появлялся быстрее* на медленной связи",
      ],
    },
  },
  about: {
    experience: {
      // "более N": 1, 21 → года; otherwise лет
      one: "более {count} года",
      few: "более {count} лет",
      many: "более {count} лет",
      other: "более {count} лет",
    },
    intro:
      "Фронтенд-разработчик с опытом *{experience}*. Создаю *веб- и десктоп-приложения* — от *киосков самообслуживания, подключённых к реальному оборудованию*, до быстрых и аккуратных веб-интерфейсов.",
    fields: [
      { label: "ЛОКАЦИЯ", lines: ["Алматы, Казахстан"] },
      {
        label: "ОБРАЗОВАНИЕ",
        lines: [
          "Университет Сулеймана Демиреля",
          "Бакалавр информационных систем, 2025",
        ],
      },
      {
        stack: true,
        label: "ФРОНТЕНД И ДЕСКТОП",
        lines: ["*React 18*, *Next.js*, Vue, Nuxt.js, *Tauri (Rust)*, *TypeScript*"],
      },
      {
        stack: true,
        label: "СОСТОЯНИЕ И МАРШРУТИЗАЦИЯ",
        lines: [
          "*Redux Toolkit*, RTK Query, *TanStack Query*, TanStack Router, Zustand, Pinia",
        ],
      },
      {
        stack: true,
        label: "СТИЛИ И ФОРМЫ",
        lines: [
          "*Tailwind CSS*, SCSS, Ant Design, Material UI, React Hook Form, Valibot",
        ],
      },
      {
        stack: true,
        label: "ОБОРУДОВАНИЕ И ИНСТРУМЕНТЫ",
        lines: [
          "*Regula SDK*, *Serial Port*, Media Foundation, GitLab CI/CD, semantic-release, Storybook, Biome",
        ],
      },
      {
        label: "ЯЗЫКИ",
        lines: [
          "Казахский, русский — родные",
          "Английский — upper-intermediate",
        ],
      },
    ],
    contact: "КОНТАКТЫ",
  },
  projectsPage: {
    screenshot: "СКРИНШОТ",
    items: {
      seruen: {
        name: "Seruen",
        type: "iOS-приложение",
        description:
          "Закрытый круг активности: шаги из Apple Health, серии и поддержка для близких людей. Expo + Supabase.",
      },
      edukey: {
        name: "EduKey",
        type: "Сайт",
        description:
          "Сайт онлайн-курса подготовки к ЕНТ по 5 предметам: калькулятор шансов на грант, профориентация, пробный тест. На казахском и русском.",
      },
      ecosystem: {
        name: "Ecosystem",
        type: "Open source",
        description:
          "Синхронизация буфера обмена и файлов между Linux, Windows, macOS, Android и iOS по локальной сети. Ядро на Rust, Tauri, Expo, шифрование Noise.",
      },
    },
  },
  palette: {
    nudge: "НАЖМИТЕ {keys}, ЧТОБЫ ПЕРЕЙТИ КУДА УГОДНО",
    label: "Быстрое меню",
    open: "БЫСТРОЕ МЕНЮ",
    placeholder: "КУДА ПЕРЕЙТИ…",
    empty: "НИЧЕГО НЕ НАЙДЕНО",
    pages: "СТРАНИЦЫ",
    actions: "ДЕЙСТВИЯ",
    copyEmail: "СКОПИРОВАТЬ ПОЧТУ",
    light: "СВЕТЛАЯ ТЕМА",
    dark: "ТЁМНАЯ ТЕМА",
    hint: "↑↓ ВЫБОР · ENTER ОТКРЫТЬ · ESC ЗАКРЫТЬ",
  },
  footer: {
    cv: "CV.PDF",
    language: "Язык",
    theme: { label: "Тема", light: "СВЕТЛАЯ", dark: "ТЁМНАЯ" },
  },
  meta: {
    home: {
      title: "Syrkhan Madiyev — Фронтенд-разработчик",
      description:
        "Фронтенд-разработчик: веб- и десктоп-приложения — от киосков самообслуживания до быстрых и аккуратных веб-интерфейсов.",
    },
    about: "Обо мне — Syrkhan Madiyev",
    projects: "Проекты — Syrkhan Madiyev",
    case: "{company} — Syrkhan Madiyev",
  },
};
