import type { L10n } from '../lib/i18n'

/** Interface strings. Keep keys flat and readable. */
export const ui = {
  nav: {
    projects: { en: 'Projects', uz: 'Loyihalar' },
    notes: { en: 'Notes', uz: 'Maqolalar' },
    stack: { en: 'Stack', uz: 'Stack' },
    contact: { en: 'Contact', uz: 'Aloqa' },
    menu: { en: 'Menu', uz: 'Menyu' },
    language: { en: 'Language', uz: 'Til' },
    systems: { en: 'Infrastructure', uz: 'Infratuzilma' },
    skip: { en: 'Skip to content', uz: "Asosiy qismga o'tish" },
  },
  hero: {
    eyebrow: { en: 'Full-Stack & Systems Engineer • Uzbekistan', uz: "Full-Stack va tizim muhandisi • O'zbekiston" },
    subtitle: {
      en: 'Building resilient Java/Spring backends, cross-platform Rust/Tauri desktop applications, and local-first AI systems under the igris.uz ecosystem.',
      uz: "igris.uz ekotizimi ostida chidamli Java/Spring backendlar, kross-platforma Rust/Tauri desktop ilovalar va local-first AI tizimlarini yarataman.",
    },
    ctaPrimary: { en: 'Explore Architecture', uz: 'Arxitekturani ko\u2018rish' },
    ctaSecondary: { en: 'Send Message', uz: 'Xabar yuborish' },
    topologyLabel: {
      en: 'How igris.uz is served: edge, tunnel, homelab node, services',
      uz: 'igris.uz qanday xizmat qiladi: edge, tunnel, homelab node, xizmatlar',
    },
  },
  projects: {
    title: { en: 'Projects', uz: 'Loyihalar' },
    lead: {
      en: 'Seven systems and libraries I designed and built. Open any of them to inspect the architecture.',
      uz: "Men loyihalab, yaratgan yettita tizim va kutubxona. Arxitekturasini ko'rish uchun istalganini oching.",
    },
    filters: {
      all: { en: 'All', uz: 'Hammasi' },
      backend: { en: 'Backend & Cloud', uz: 'Backend va Cloud' },
      desktop: { en: 'Desktop & Rust', uz: 'Desktop va Rust' },
      ai: { en: 'AI & Civic Tech', uz: 'AI va Civic Tech' },
    },
    status: {
      production: { en: 'Production', uz: 'Production' },
      active: { en: 'Active Dev', uz: 'Rivojlanmoqda' },
      shipped: { en: 'Shipped', uz: 'Topshirilgan' },
    },
    problem: { en: 'Problem', uz: 'Muammo' },
    solution: { en: 'Solution', uz: 'Yechim' },
    role: { en: 'Role', uz: 'Rol' },
    decisions: { en: 'Key engineering decisions', uz: 'Asosiy muhandislik qarorlari' },
    inspect: { en: 'Inspect Architecture', uz: 'Arxitekturani ko\u2018rish' },
    flow: { en: 'Data flow', uz: "Ma'lumotlar oqimi" },
    security: { en: 'Security', uz: 'Xavfsizlik' },
    performance: { en: 'Performance', uz: 'Unumdorlik' },
    live: { en: 'Open live site', uz: 'Saytni ochish' },
    repo: { en: 'GitHub', uz: 'GitHub' },
    close: { en: 'Close', uz: 'Yopish' },
    empty: { en: 'No projects in this category yet.', uz: "Bu toifada hozircha loyiha yo'q." },
  },
  notes: {
    title: { en: 'Engineering notes', uz: 'Muhandislik yozuvlari' },
    lead: {
      en: 'Short write-ups of decisions I made while building these systems.',
      uz: 'Ushbu tizimlarni qurishda qabul qilgan qarorlarim haqida qisqa yozuvlar.',
    },
    read: { en: 'Read note', uz: "Yozuvni o'qish" },
    min: { en: 'min read', uz: "daqiqa o'qish" },
    entries: { en: 'entries', uz: 'yozuv' },
  },
  stack: {
    title: { en: 'Stack & mentorship', uz: 'Stack va mentorlik' },
    lead: { en: 'What I build with, and what I teach.', uz: "Nima bilan qurishim va nimani o'rgatishim." },
    experience: { en: 'Experience', uz: 'Tajriba' },
    focus: { en: 'Currently exploring', uz: "Hozirgi o'rganish yo'nalishlari" },
    languages: { en: 'Languages', uz: 'Tillar' },
  },
  contact: {
    title: { en: "Let's talk", uz: 'Bog\u2018laning' },
    lead: {
      en: 'Tell me about the system you need built, or the skill you want to learn.',
      uz: "Qanday tizim kerakligini yoki qaysi ko'nikmani o'rganmoqchi ekaningizni yozing.",
    },
    copyEmail: { en: 'Copy email', uz: 'Emailni nusxalash' },
    copied: { en: 'Email copied to clipboard', uz: 'Email nusxalandi' },
    copyFailed: { en: 'Could not copy. Use the mailto link instead.', uz: "Nusxalab bo'lmadi. Mailto havolasidan foydalaning." },
    sendEmail: { en: 'Write an email', uz: 'Email yozish' },
    name: { en: 'Name', uz: 'Ism' },
    contactField: { en: 'Email or @Telegram', uz: 'Email yoki @Telegram' },
    projectType: { en: 'Project Type', uz: 'Loyiha turi' },
    message: { en: 'Message', uz: 'Xabar' },
    send: { en: 'Send message', uz: 'Xabar yuborish' },
    sending: { en: 'Sending…', uz: 'Yuborilmoqda…' },
    wait: { en: 'Send again in', uz: 'Qayta yuborish:' },
    errors: {
      required: { en: 'This field is required.', uz: 'Bu maydon majburiy.' },
      invalid: { en: 'Enter a valid email or a @username (5+ characters).', uz: "To'g'ri email yoki @username kiriting (kamida 5 belgi)." },
      tooLong: { en: 'Message is too long (max 2000 characters).', uz: 'Xabar juda uzun (ko\u2018pi bilan 2000 belgi).' },
    },
    fallbackNotice: {
      en: 'The direct form is not connected yet. Sending opens Telegram with your message prefilled.',
      uz: "To'g'ridan-to'g'ri forma hali ulanmagan. Yuborganda xabaringiz tayyor holda Telegram ochiladi.",
    },
    sent: { en: 'Message sent. I will reply soon.', uz: 'Xabar yuborildi. Tez orada javob beraman.' },
    failed: {
      en: 'Could not send your message. Use Telegram or email instead:',
      uz: "Xabar yuborilmadi. Telegram yoki email orqali yozing:",
    },
    opened: { en: 'Telegram opened with your message.', uz: 'Telegram xabaringiz bilan ochildi.' },
    viaTelegram: { en: 'Telegram', uz: 'Telegram' },
    viaEmail: { en: 'Email', uz: 'Email' },
    chars: { en: 'characters', uz: 'belgi' },
    profiles: { en: 'Developer profiles', uz: 'Dasturchi profillari' },
  },
}

export type UiText = L10n
