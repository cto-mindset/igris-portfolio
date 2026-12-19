import type { L10n } from '../lib/i18n'

export type StatusKind = 'edge' | 'online' | 'tunnel'

// TODO(native review): Uzbek strings were written by the builder, please proofread.
export const site = {
  domain: 'igris.uz',
  name: 'Dilshod Fayzullayev',
  handle: 'Dylan / @cto-mindset',
  email: 'fullstack.dev.uz@gmail.com',
  /** Change this to retarget the Telegram link and the form fallback. */
  telegramUsername: 'cto_mindset',
  links: {
    github: 'https://github.com/cto-mindset/',
    upwork: 'https://www.upwork.com/freelancers/~018d072c1a9ce9a5f2?mp_source=share',
    linkedin: 'https://www.linkedin.com/in/cto-mindset',
  },
  profiles: {
    leetcode: 'https://leetcode.com/DevNucleus',
    stackoverflow: 'https://stackoverflow.com/users/27341130/dilshod-fayzullayev',
    devto: 'https://dev.to/zynex',
    x: 'https://twitter.com/brogrammer_dev',
  },
  meta: {
    years: { en: '4+ years experience', uz: '4+ yil tajriba' } satisfies L10n,
    languages: { en: 'Uzbek (Native), English', uz: "O'zbek (ona tili), Ingliz" } satisfies L10n,
    location: { en: 'Karakalpakstan, Uzbekistan', uz: "Qoraqalpog'iston, O'zbekiston" } satisfies L10n,
  },
  /** Optional, no secrets: POST target for the contact form (a future backend). */
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined,
  /** Optional: reserved for a future live status feed. Static config is used until then. */
  statusUrl: import.meta.env.VITE_STATUS_URL as string | undefined,
  status: {
    summary: { en: 'All Systems Operational', uz: 'Barcha tizimlar ishlayapti' } satisfies L10n,
    items: [
      { host: 'igris.uz', state: { en: 'Edge', uz: 'Edge' }, kind: 'edge' },
      { host: 'algojava.igris.uz', state: { en: 'Online', uz: 'Onlayn' }, kind: 'online' },
      { host: 'up4ever.me', state: { en: 'Online', uz: 'Onlayn' }, kind: 'online' },
      {
        host: 'Ubuntu Homelab Node',
        state: { en: 'Cloudflare Tunnel', uz: 'Cloudflare Tunnel' },
        kind: 'tunnel',
      },
    ] as { host: string; state: L10n; kind: StatusKind }[],
  },
  strip: ['Java 21 & Spring Boot', 'Rust & Tauri v2', 'React 19 & TypeScript', 'Self-Hosted Linux'],
  footer: '© 2026 igris.uz — Dilshod Fayzullayev. Built with React, TypeScript & Tailwind CSS.',
}

export const projectTypes: L10n[] = [
  { en: 'Backend / API', uz: 'Backend / API' },
  { en: 'Desktop app', uz: 'Desktop ilova' },
  { en: 'Web app', uz: 'Veb ilova' },
  { en: 'AI / automation', uz: 'AI / avtomatlashtirish' },
  { en: 'Mentoring', uz: 'Mentorlik' },
  { en: 'Something else', uz: 'Boshqa' },
]

export const stack: { title: L10n; focus: L10n; items: string[] }[] = [
  {
    title: { en: 'Backend & Distributed', uz: 'Backend va taqsimlangan tizimlar' },
    focus: {
      en: 'Server-authoritative APIs, identity federation, and stateful real-time sessions.',
      uz: 'Server nazoratidagi APIlar, identifikatsiya federatsiyasi va jonli sessiyalar.',
    },
    items: [
      'Java 21',
      'Spring Boot',
      'Spring Security',
      'OAuth2 / OIDC',
      'REST & WebSocket',
      'Microservices',
      'Kafka & RabbitMQ',
    ],
  },
  {
    title: { en: 'Desktop & Systems', uz: 'Desktop va tizim dasturlash' },
    focus: {
      en: 'Native background agents, offline-first runtimes, AST tooling, and on-device AI.',
      uz: 'Native fon agentlari, offline-first muhitlar, AST vositalari va lokal AI.',
    },
    items: [
      'Rust',
      'Tauri v2',
      'AST interpreters',
      'Offline-first design',
      'Local AI (Ollama)',
      'Mobile AR (QR + WebAR)',
    ],
  },
  {
    title: { en: 'Frontend & UI', uz: 'Frontend va UI' },
    focus: {
      en: 'Accessible single-page interfaces, shared web/desktop UIs, and clear design systems.',
      uz: 'Qulay SPA interfeyslar, veb/desktop umumiy UI va aniq dizayn tizimlari.',
    },
    items: [
      'React 19',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'Redux & Sass',
      'IndexedDB',
      'Vite & Figma',
    ],
  },
  {
    title: { en: 'Data & Infrastructure', uz: "Ma'lumotlar va infratuzilma" },
    focus: {
      en: 'Relational schemas, encrypted local full-text search, and zero-port-forward self-hosting.',
      uz: 'Relyatsion sxemalar, shifrlangan lokal qidiruv va port ochmasdan self-hosting.',
    },
    items: [
      'PostgreSQL',
      'Redis & MySQL',
      'SQLite (WAL, FTS5)',
      'Docker & Linux',
      'Grafana & Kibana',
      'Cloudflare Tunnel',
    ],
  },
]

export const learning: L10n<string[]> = {
  en: [
    'Advanced System Design',
    'Microservices Architecture',
    'AI Integration into SaaS',
    'High-Performance Rust Services',
  ],
  uz: [
    'Chuqur System Design',
    'Mikroservislar arxitekturasi',
    'SaaS tizimlariga AI integratsiyasi',
    'Yuqori unumdor Rust xizmatlari',
  ],
}

export const experience: { org: string; period: L10n; role: L10n; detail: L10n }[] = [
  {
    org: 'Buston Software LLC',
    period: { en: 'Oct 2024 — Present', uz: 'Okt 2024 — Hozirgacha' },
    role: { en: 'Full-Stack Web Developer (Education Dept.)', uz: "Full-Stack veb dasturchi (Ta'lim bo'limi)" },
    detail: {
      en: 'Developing scalable Java Spring Boot and React.js web apps, REST APIs, microservices, educational platforms (student management, payments, automation), Telegram bots, and real-time integrations.',
      uz: "Java Spring Boot va React.js da masshtablanuvchi veb ilovalar, REST API va mikroservislar, ta'lim platformalari (o'quvchilar boshqaruvi, to'lovlar, avtomatlashtirish), Telegram botlar va real-time integratsiyalar.",
    },
  },
  {
    org: 'Center for the Development of Digital Education',
    period: { en: 'Dec 2025 — Jul 2027', uz: 'Dek 2025 — Iyul 2027' },
    role: {
      en: 'IT Programming Mentor · Al-Xorazmiy vorislari',
      uz: 'IT dasturlash mentori · Al-Xorazmiy vorislari',
    },
    detail: {
      en: 'Official mentor under the Ministry of Digital Technologies of Uzbekistan (2 consecutive terms), teaching Web Development (HTML/CSS/JS) and UI/UX (Figma) across 4 student cohorts.',
      uz: "Raqamli texnologiyalar vazirligi huzuridagi rasmiy mentor (ketma-ket 2 mavsum), 4 ta o'quvchi guruhiga Veb dasturlash (HTML/CSS/JS) va UI/UX (Figma) o'rgatish.",
    },
  },
  {
    org: 'Zynex / Dylan Labs',
    period: { en: 'Ongoing', uz: 'Davom etmoqda' },
    role: { en: 'Founder', uz: 'Asoschi' },
    detail: {
      en: 'Product studio behind Zynex ID, TirikTasvir (ViviPic), and the igris.uz ecosystem.',
      uz: 'Zynex ID, TirikTasvir (ViviPic) va igris.uz ekotizimi ortidagi mahsulot studiyasi.',
    },
  },
  {
    org: 'IT Park Karakalpakstan LLC',
    period: { en: 'Oct 2023 — May 2025', uz: 'Okt 2023 — May 2025' },
    role: { en: 'IT Center Manager', uz: 'IT Markaz menejeri' },
    detail: {
      en: 'Managed IT training center operations and student programs, organized programming courses, mentored students, and built internal attendance, task tracking, and communication tools.',
      uz: "IT o'quv markazi faoliyati va talabalar dasturlarini boshqarish, dasturlash kurslarini tashkil etish, mentorlik hamda davomat, vazifalar va muloqot uchun ichki tizimlarni yaratish.",
    },
  },
  {
    org: 'TATU',
    period: { en: '2024 — 2028', uz: '2024 — 2028' },
    role: { en: 'B.Sc. Software Engineering (3rd year)', uz: 'Dasturiy injiniring bakalavri (3-kurs)' },
    detail: {
      en: 'Tashkent University of Information Technologies named after Muhammad al-Khwarizmi.',
      uz: "Muhammad al-Xorazmiy nomidagi Toshkent axborot texnologiyalari universiteti.",
    },
  },
]
