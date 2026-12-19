import type { Project } from './types'

// TODO(native review): architecture details and Uzbek text were drafted by the builder from the
// project summaries. Verify technical claims against the real systems before publishing.
const GITHUB = 'https://github.com/cto-mindset/'

export const projects: Project[] = [
  {
    id: 'up4ever',
    name: 'Up4Ever',
    host: 'up4ever.me',
    category: ['backend', 'desktop'],
    status: 'production',
    role: {
      en: 'System Architect & Full-Stack Engineer',
      uz: 'Tizim arxitektori va Full-Stack muhandis',
    },
    summary: {
      problem: {
        en: 'Online exams are easy to cheat on: students switch tabs, share screens and look things up.',
        uz: "Onlayn imtihonlarda aldash oson: o'quvchilar tabni almashtiradi, ekranni ulashadi va javob qidiradi.",
      },
      solution: {
        en: 'Teacher-controlled live sessions with tab-switch enforcement, plus a background Rust/Tauri agent that captures the screen for proctoring.',
        uz: "O'qituvchi boshqaradigan jonli sessiyalar, tab almashtirishni nazorat qilish va proktoring uchun ekranni yozuvchi Rust/Tauri agenti.",
      },
    },
    tags: ['Java', 'Spring Boot', 'PostgreSQL', 'React', 'Rust', 'Tauri'],
    links: { live: 'https://up4ever.me', repo: GITHUB },
    architecture: {
      diagram: 'up4ever',
      flow: {
        en: [
          'The teacher opens a session; the Spring Boot API stores its state in PostgreSQL.',
          'Students join from the React client, which keeps a live channel to the server.',
          'The browser reports focus loss and tab switches; the server applies the session policy.',
          'The native Rust/Tauri agent captures the screen in the background and uploads frames to the API.',
          'The teacher watches the session live and reviews flagged events afterwards.',
        ],
        uz: [
          "O'qituvchi sessiyani ochadi; Spring Boot API holatni PostgreSQLda saqlaydi.",
          "O'quvchilar React klientidan qo'shiladi, klient serverga jonli kanal ochib turadi.",
          "Brauzer fokus yo'qolishi va tab almashtirishni yuboradi; server sessiya qoidasini qo'llaydi.",
          "Native Rust/Tauri agenti ekranni fonda yozadi va kadrlarni APIga yuboradi.",
          "O'qituvchi sessiyani jonli kuzatadi, belgilangan hodisalarni keyin ko'rib chiqadi.",
        ],
      },
      security: {
        en: [
          'The server is the source of truth for session policy; the client only reports events.',
          'Capture is tied to an active session and a session-scoped token.',
          'Roles (teacher / student) are enforced on every API call.',
        ],
        uz: [
          'Sessiya qoidasi uchun yagona manba server; klient faqat hodisalarni yuboradi.',
          'Yozib olish faol sessiya va sessiyaga bog\u2018langan token bilan cheklangan.',
          "Rollar (o'qituvchi / o'quvchi) har bir API chaqiruvida tekshiriladi.",
        ],
      },
      performance: {
        en: [
          'The capture agent runs natively in Rust, keeping CPU and memory use low.',
          'Live updates use a persistent connection instead of polling.',
        ],
        uz: [
          'Yozib olish agenti Rustda native ishlaydi, CPU va xotira kam sarflanadi.',
          "Jonli yangilanishlar so'rov yuborish o'rniga doimiy ulanish orqali keladi.",
        ],
      },
    },
  },
  {
    id: 'algojava',
    name: 'AlgoJava & AlgoJS',
    host: 'algojava.igris.uz',
    category: ['desktop'],
    status: 'active',
    role: {
      en: 'Creator & Desktop Systems Engineer',
      uz: 'Muallif va desktop tizimlar muhandisi',
    },
    summary: {
      problem: {
        en: 'Learning algorithms needs steady practice, but good problem sets are online-only and have no clear progression.',
        uz: "Algoritmlarni o'rganish uchun doimiy mashq kerak, ammo yaxshi masalalar faqat onlayn va tartibli bosqichlarsiz.",
      },
      solution: {
        en: 'An offline-first desktop and web environment for solving problems, organised as progressive coding tracks.',
        uz: "Masalalarni yechish uchun offline-first desktop va veb muhit, bosqichma-bosqich kodlash yo'nalishlari bilan.",
      },
    },
    tags: ['Rust', 'Tauri v2', 'React', 'TypeScript', 'Java'],
    links: { live: 'https://algojava.igris.uz', repo: GITHUB },
    architecture: {
      diagram: 'algo',
      flow: {
        en: [
          'The React UI loads a track and its problems from local storage.',
          'The learner writes a solution in the editor.',
          'The Tauri shell hands the code to a Rust runner on the same machine.',
          'The runner compiles and executes it against the test cases and returns the verdicts.',
          'Progress is saved locally and can sync when the web version is online.',
        ],
        uz: [
          "React UI yo'nalish va masalalarni lokal xotiradan yuklaydi.",
          "O'quvchi yechimni muharrirda yozadi.",
          "Tauri qobig'i kodni shu kompyuterdagi Rust ishga tushiruvchisiga beradi.",
          'Ishga tushiruvchi kodni kompilyatsiya qilib, test holatlarida ishlatadi va natijani qaytaradi.',
          'Progress lokal saqlanadi va veb versiya onlayn bo\u2018lganda sinxronlanishi mumkin.',
        ],
      },
      security: {
        en: [
          'User code runs in a separate process, never inside the UI process.',
          'Execution is limited by time and output size.',
        ],
        uz: [
          'Foydalanuvchi kodi UI jarayonida emas, alohida jarayonda ishlaydi.',
          'Bajarilish vaqti va chiqish hajmi cheklangan.',
        ],
      },
      performance: {
        en: [
          'Everything needed to practise works without a network connection.',
          'A shared TypeScript UI serves both the desktop app and the web version.',
        ],
        uz: [
          'Mashq qilish uchun kerak narsalarning hammasi internetsiz ishlaydi.',
          'Umumiy TypeScript UI ham desktop, ham veb versiyaga xizmat qiladi.',
        ],
      },
    },
  },
  {
    id: 'kiosk',
    name: "Ellikqal'a Civic AI Infokiosk",
    category: ['ai', 'desktop'],
    status: 'shipped',
    role: {
      en: 'Lead Systems & Local-AI Engineer',
      uz: 'Yetakchi tizim va lokal-AI muhandisi',
    },
    summary: {
      problem: {
        en: 'Residents queue for routine municipal information, and a kiosk cannot depend on a stable internet connection.',
        uz: "Aholi oddiy ma'lumot uchun navbatda turadi, kiosk esa barqaror internetga tayana olmaydi.",
      },
      solution: {
        en: 'A touchscreen self-service kiosk with offline Uzbek speech-to-text, an encrypted local knowledge base, thermal receipt printing and local or cloud RAG.',
        uz: "Sensorli o'z-o'ziga xizmat kioski: offline o'zbekcha nutqni matnga o'girish, shifrlangan lokal bilimlar bazasi, termal chek chop etish va lokal yoki bulutli RAG.",
      },
    },
    tags: ['Rust', 'Tauri v2', 'React 19', 'SQLite', 'Ollama'],
    links: {},
    architecture: {
      diagram: 'kiosk',
      flow: {
        en: [
          'A resident speaks or taps on the React 19 touch interface.',
          'Offline Uzbek speech-to-text turns speech into a query on the device.',
          'The Rust core searches the SQLite FTS5 index for matching documents.',
          'A local Ollama model answers from those documents; the cloud model is the optional fallback.',
          'The answer is shown on screen and can be printed as a receipt on the thermal printer.',
        ],
        uz: [
          "Fuqaro React 19 sensorli interfeysda gapiradi yoki bosadi.",
          "Offline o'zbekcha STT nutqni qurilmaning o'zida so'rovga aylantiradi.",
          'Rust yadrosi SQLite FTS5 indeksidan mos hujjatlarni qidiradi.',
          "Lokal Ollama modeli shu hujjatlarga tayanib javob beradi; bulutli model ixtiyoriy zaxira.",
          "Javob ekranda ko'rsatiladi va termal printerda chek sifatida chop etilishi mumkin.",
        ],
      },
      security: {
        en: [
          'The knowledge base is stored in SQLite encrypted with AES-256-GCM.',
          'Speech is processed on the device and is not sent to the cloud.',
          'Cloud RAG is opt-in, so the kiosk works fully offline by default.',
        ],
        uz: [
          "Bilimlar bazasi AES-256-GCM bilan shifrlangan SQLiteda saqlanadi.",
          "Nutq qurilmaning o'zida qayta ishlanadi va bulutga yuborilmaydi.",
          "Bulutli RAG ixtiyoriy, shuning uchun kiosk odatda to'liq offline ishlaydi.",
        ],
      },
      performance: {
        en: [
          'FTS5 gives fast full-text search with no external search service.',
          'The Rust core keeps the footprint small enough for kiosk hardware.',
        ],
        uz: [
          "FTS5 tashqi qidiruv xizmatisiz tez to'liq matnli qidiruv beradi.",
          "Rust yadrosi kiosk uskunasi uchun yetarlicha yengil.",
        ],
      },
    },
  },
  {
    id: 'flowstudio',
    name: 'Flow Studio',
    category: ['desktop'],
    status: 'active',
    role: {
      en: 'Creator & Language Tooling Engineer',
      uz: 'Muallif va til vositalari muhandisi',
    },
    summary: {
      problem: {
        en: 'Beginners struggle to see how a program actually runs, step by step.',
        uz: "Yangi boshlovchilar dastur qadamma-qadam qanday ishlashini ko'rishda qiynaladi.",
      },
      solution: {
        en: 'A visual flowchart programming IDE that interprets the diagram as an AST, steps through it and shows live variable values.',
        uz: "Blok-sxemani AST sifatida talqin qiladigan, qadamma-qadam yurgizadigan va o'zgaruvchilarni jonli ko'rsatadigan vizual dasturlash IDE.",
      },
    },
    tags: ['Rust', 'Tauri', 'TypeScript', 'AST'],
    links: {},
    architecture: {
      diagram: 'flow',
      flow: {
        en: [
          'The user builds a flowchart on the TypeScript canvas.',
          'The editor converts the graph into an AST and validates it.',
          'The Rust interpreter walks the AST one node at a time.',
          'After every step it emits the current node and variable state to the UI.',
          'The UI highlights the active block and updates the variable panel live.',
        ],
        uz: [
          "Foydalanuvchi TypeScript canvasda blok-sxema tuzadi.",
          'Muharrir grafni ASTga aylantiradi va tekshiradi.',
          'Rust interpretatori ASTni tugunma-tugun yurib chiqadi.',
          "Har qadamdan keyin joriy tugun va o'zgaruvchilar holatini UIga yuboradi.",
          "UI faol blokni ajratadi va o'zgaruvchilar panelini jonli yangilaydi.",
        ],
      },
      security: {
        en: [
          'Programs are interpreted, never compiled or executed as native code.',
          'Loops are bounded by a step limit so a bad diagram cannot hang the app.',
        ],
        uz: [
          "Dasturlar talqin qilinadi, native kod sifatida kompilyatsiya yoki ishga tushirilmaydi.",
          "Sikllar qadam limiti bilan cheklangan, noto'g'ri sxema ilovani qotira olmaydi.",
        ],
      },
      performance: {
        en: [
          'The interpreter runs in the Rust process, outside the UI thread.',
          'Only state changes are sent to the UI, not the whole program.',
        ],
        uz: [
          'Interpretator Rust jarayonida, UI oqimidan tashqarida ishlaydi.',
          "UIga butun dastur emas, faqat holat o'zgarishlari yuboriladi.",
        ],
      },
    },
  },
  {
    id: 'zynex',
    name: 'Zynex ID',
    category: ['backend'],
    status: 'production',
    role: {
      en: 'Founder & Backend Architect',
      uz: 'Asoschi va backend arxitektori',
    },
    summary: {
      problem: {
        en: 'Every product ends up with its own login, passwords and permission rules.',
        uz: 'Har bir mahsulot o\u2018zining login, parol va ruxsat qoidalarini yozishga majbur bo\u2018ladi.',
      },
      solution: {
        en: 'One centralized identity provider with Single Sign-On, OAuth2 and OpenID Connect for all products.',
        uz: "Barcha mahsulotlar uchun yagona kirish (SSO), OAuth2 va OpenID Connect beradigan markazlashgan identifikatsiya provayderi.",
      },
    },
    tags: ['Java', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'Docker'],
    links: {},
    architecture: {
      diagram: 'zynex',
      flow: {
        en: [
          'A client app redirects the user to Zynex ID (authorization code flow).',
          'The user signs in once; Spring Security creates the session.',
          'Zynex ID returns a code that the client exchanges for tokens.',
          'The client validates the ID token and calls its own API with the access token.',
          'Other products reuse the same session, so the user signs in only once.',
        ],
        uz: [
          'Klient ilova foydalanuvchini Zynex IDga yo\u2018naltiradi (authorization code flow).',
          'Foydalanuvchi bir marta kiradi; Spring Security sessiya yaratadi.',
          'Zynex ID kod qaytaradi, klient uni tokenlarga almashtiradi.',
          "Klient ID tokenni tekshiradi va access token bilan o'z APIsini chaqiradi.",
          "Boshqa mahsulotlar shu sessiyadan foydalanadi, shuning uchun foydalanuvchi bir marta kiradi.",
        ],
      },
      security: {
        en: [
          'Standard OAuth2 / OpenID Connect flows instead of custom login protocols.',
          'Passwords are stored only in Zynex ID, hashed, never in client products.',
          'Registered clients and exact redirect URIs are checked on every request.',
        ],
        uz: [
          "Maxsus login protokollari o'rniga standart OAuth2 / OpenID Connect oqimlari.",
          "Parollar faqat Zynex IDda xeshlangan holda saqlanadi, mahsulotlarda saqlanmaydi.",
          "Ro'yxatdan o'tgan klientlar va aniq redirect URIlar har so'rovda tekshiriladi.",
        ],
      },
      performance: {
        en: [
          'Resource servers validate signed tokens locally without calling the provider each time.',
          'Docker packaging gives repeatable deployments on the homelab.',
        ],
        uz: [
          "Resurs serverlari imzolangan tokenlarni har safar provayderga murojaat qilmay, lokal tekshiradi.",
          'Docker qadoqlash homelabda takrorlanadigan deployni beradi.',
        ],
      },
    },
  },
  {
    id: 'tiriktasvir',
    name: 'TirikTasvir (ViviPic)',
    category: ['backend'],
    status: 'active',
    role: {
      en: 'Creator & Full-Stack / AR Engineer',
      uz: 'Muallif va Full-Stack / AR muhandis',
    },
    summary: {
      problem: {
        en: 'Printed photos and physical keepsakes remain static and cannot carry rich interactive video or stories.',
        uz: "Chop etilgan suratlar statik qoladi va ularda interaktiv video yoki hikoyalarni saqlab bo'lmaydi.",
      },
      solution: {
        en: 'An augmented-reality platform that turns printed images into interactive mobile AR experiences via QR scanning, powered by Spring Boot and Rust services.',
        uz: "QR skanerlash orqali oddiy suratlarni mobil AR (kengaytirilgan reallik) tajribasiga aylantiradigan, Spring Boot va Rust xizmatlariga tayangan platforma.",
      },
    },
    tags: ['Spring Boot', 'JavaScript', 'Rust', 'WebAR', 'QR'],
    links: {},
    architecture: {
      diagram: 'tiriktasvir',
      flow: {
        en: [
          'A creator uploads a target photo and paired video asset through the web studio.',
          'The backend registers the target mapping and generates a unique scannable QR code.',
          'A viewer scans the QR code to launch the lightweight mobile WebAR experience.',
          'Media and tracking metadata are delivered from the Spring / Rust asset service.',
          'The mobile client overlays the interactive media cleanly onto the printed photo.',
        ],
        uz: [
          "Muallif asosiy surat va unga biriktirilgan videoni veb studiya orqali yuklaydi.",
          "Backend surat-video bog'lanishini ro'yxatdan o'tkazadi va noyob QR kod yaratadi.",
          "Tomoshabin QR kodni skanerlab, yengil mobil WebAR sahifasini ochadi.",
          "Media va tracking metama'lumotlari Spring / Rust xizmati orqali uzatiladi.",
          "Mobil klient interaktiv mediani chop etilgan surat ustida aniq ko'rsatadi.",
        ],
      },
      security: {
        en: [
          'Uploaded assets are validated for type and size before being stored for delivery.',
          'Public QR routes expose only published media descriptors, keeping management endpoints authenticated.',
        ],
        uz: [
          "Yuklangan media fayllar saqlanishdan oldin turi va hajmi bo'yicha tekshiriladi.",
          "Ochiq QR marshrutlari faqat nashr etilgan media tavsiflarini qaytaradi, boshqaruv APIlari himoyalangan.",
        ],
      },
      performance: {
        en: [
          'Rust handles high-throughput asset delivery and image preparation work efficiently.',
          'Lazy media loading keeps initial mobile WebAR startup fast on cellular connections.',
        ],
        uz: [
          "Rust yuqori yuklamali media uzatish va surat tayyorlash ishlarini tez bajaradi.",
          "Media kechiktirib yuklanishi mobil tarmoqlarda WebAR tez ochilishini ta'minlaydi.",
        ],
      },
    },
  },
  {
    id: 'idbhelper',
    name: 'idb-helper (NPM)',
    category: [],
    status: 'shipped',
    role: {
      en: 'Author & Open-Source Maintainer',
      uz: 'Muallif va Open-Source qo\u2018llab-quvvatlovchi',
    },
    summary: {
      problem: {
        en: 'The native browser IndexedDB API is verbose and event-driven, slowing down simple offline storage needs.',
        uz: "Brauzerning native IndexedDB APIsi murakkab va hodisalarga asoslangan bo'lib, oddiy offline saqlashni qiyinlashtiradi.",
      },
      solution: {
        en: 'A lightweight Promise-based NPM wrapper giving IndexedDB a clean, LocalStorage-like key/value API for structured browser storage.',
        uz: "IndexedDB uchun qulay, LocalStorage ga o'xshash Promise asosidagi yengil NPM kutubxonasi.",
      },
    },
    tags: ['JavaScript', 'IndexedDB', 'Node.js', 'Babel', 'ESLint'],
    links: {},
    architecture: {
      diagram: 'idbhelper',
      flow: {
        en: [
          'Application code calls async helpers such as get, set, remove, or clear.',
          'idb-helper wraps IndexedDB requests and transaction events into standard Promises.',
          'Operations queue safely against a lazily opened database connection.',
          'Structured data persists locally inside the browser IndexedDB object store.',
        ],
        uz: [
          "Ilova kodi get, set, remove yoki clear kabi asinxron yordamchi funksiyalarni chaqiradi.",
          "idb-helper IndexedDB so'rovlari va tranzaksiyalarini standart Promise ga o'raydi.",
          "Amallar kechiktirib ochilgan baza ulanishida xavfsiz navbat bilan bajariladi.",
          "Tuzilgan ma'lumotlar brauzerning lokal IndexedDB saqlagichida saqlanadi.",
        ],
      },
      security: {
        en: [
          'Runs strictly inside the browser origin boundary with zero external network calls or dependencies.',
          'Explicit error propagation prevents silent data loss when storage quotas are reached.',
        ],
        uz: [
          "Faqat brauzer origin chegarasida ishlaydi, tashqi tarmoq so'rovlari va qaramliklarsiz.",
          "Kvota to'lganda xatolarni aniq qaytaradi va ma'lumotlar jimgina yo'qolishining oldini oladi.",
        ],
      },
      performance: {
        en: [
          'Minimal runtime footprint compiled cleanly with Babel and linted with ESLint.',
          'Async IndexedDB transactions avoid blocking the main UI thread like synchronous LocalStorage.',
        ],
        uz: [
          "Babel bilan yig'ilgan va ESLint bilan tekshirilgan minimal runtime hajmi.",
          "Asinxron tranzaksiyalar sinxron LocalStorage dan farqli ravishda asosiy UI oqimini bloklamaydi.",
        ],
      },
    },
  },
]
