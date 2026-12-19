import type { Note } from './types'

// TODO(native review): note bodies and Uzbek text were drafted by the builder. Edit freely.
export const notes: Note[] = [
  {
    id: 'offline-first-tauri',
    title: {
      en: 'Architecting Offline-First Desktop Apps with Rust, Tauri v2, and SQLite WAL',
      uz: 'Rust, Tauri v2 va SQLite WAL bilan offline-first desktop ilovalar arxitekturasi',
    },
    minutes: 6,
    tags: ['Rust', 'Tauri v2', 'SQLite'],
    body: {
      en: `## The rule: the local database is the app

An offline-first app treats the network as an optional sync channel, not as a dependency. The UI reads and writes only the local SQLite file. Everything else (sync, updates, AI calls) happens around it.

## Why SQLite in WAL mode

Write-ahead logging lets readers keep reading while a writer commits. For a desktop UI that is exactly the shape you want: the interface queries constantly, while a background task writes.

\`\`\`sql
PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;
PRAGMA foreign_keys = ON;
\`\`\`

## Keeping the boundary clean in Tauri v2

- Put all database access in the Rust core and expose a small set of typed commands.
- The React UI never builds SQL; it calls \`invoke\` and renders the result.
- Run long work on background tasks and report progress with events, so the UI thread stays free.

## Sync without drama

- Give every row a stable id and an \`updated_at\` value.
- Keep a local outbox of changes that have not reached the server yet.
- When the network returns, replay the outbox and pull what changed, then resolve conflicts with an explicit rule.

## What to remember

Decide early what happens on conflict and on a failed migration. Those two cases are where offline apps lose user trust.`,
      uz: `## Qoida: lokal baza bu ilovaning o'zi

Offline-first ilova tarmoqni majburiy qaramlik emas, ixtiyoriy sinxronlash kanali deb biladi. UI faqat lokal SQLite faylidan o'qiydi va yozadi. Qolgan hamma narsa (sinxronlash, yangilanish, AI chaqiruvlari) uning atrofida bajariladi.

## Nega SQLite WAL rejimida

Write-ahead logging yozuvchi commit qilayotganda ham o'quvchilarga o'qishni davom ettirishga imkon beradi. Desktop UI uchun aynan shu kerak: interfeys doim so'rov yuboradi, fon vazifasi esa yozadi.

\`\`\`sql
PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;
PRAGMA foreign_keys = ON;
\`\`\`

## Tauri v2 da chegarani toza saqlash

- Bazaga barcha murojaatni Rust yadrosiga joylang va kichik, tiplangan buyruqlar to'plamini oching.
- React UI hech qachon SQL yozmaydi; u \`invoke\` chaqiradi va natijani chizadi.
- Uzoq ishlarni fon vazifalarida bajaring va jarayonni eventlar bilan xabar qiling, shunda UI oqimi bo'sh qoladi.

## Muammosiz sinxronlash

- Har bir qatorga barqaror id va \`updated_at\` bering.
- Serverga hali yetmagan o'zgarishlar uchun lokal outbox saqlang.
- Tarmoq qaytganda outboxni qayta yuboring, o'zgarganlarni tortib oling va konfliktni aniq qoida bilan hal qiling.

## Esda tuting

Konflikt va muvaffaqiyatsiz migratsiya holatida nima bo'lishini oldindan hal qiling. Offline ilovalar foydalanuvchi ishonchini aynan shu ikki holatda yo'qotadi.`,
    },
  },
  {
    id: 'zero-trust-proctoring',
    title: {
      en: 'Zero-Trust Anti-Cheating Proctoring: Bridging Web Exams with Native Rust Agents',
      uz: "Zero-trust anti-cheating proktoring: veb imtihonlarni native Rust agentlari bilan bog'lash",
    },
    minutes: 7,
    tags: ['Security', 'Rust', 'Spring Boot'],
    body: {
      en: `## Start from the threat model

A browser cannot prove anything about the machine it runs on. A student controls the page, the console and the network tab. So the design rule is simple: never trust the client, verify everything on the server.

## What the browser can and cannot do

- It can report tab visibility and focus changes. It can be bypassed, so treat those reports as signals, not proof.
- It cannot see other windows or other displays.

## Where the native agent fits

A small Rust agent, shipped with Tauri, runs next to the browser and covers what the page cannot: capturing the screen while a session is active.

- It starts only when a teacher-controlled session starts, and it stops when the session ends.
- It authenticates with a session-scoped token issued by the server, not with the student's account password.
- It uploads frames over TLS and keeps nothing it does not need locally.

## The server decides

\`\`\`text
event (client) -> API validates token + session state -> policy engine -> store -> teacher view
\`\`\`

Session policy lives on the server: what counts as a violation, when to warn and when to lock. The client and the agent only report.

## Trade-offs to be honest about

Proctoring raises the cost of cheating; it does not make it impossible. Say so in the product, and be clear with students about what is captured and why.`,
      uz: `## Tahdid modelidan boshlang

Brauzer o'zi ishlayotgan kompyuter haqida hech narsani isbotlay olmaydi. O'quvchi sahifani, konsolni va tarmoq tabini boshqaradi. Shuning uchun qoida oddiy: klientga ishonmang, hamma narsani serverda tekshiring.

## Brauzer nima qila oladi va nima qila olmaydi

- U tab ko'rinishi va fokus o'zgarishlarini yubora oladi. Buni chetlab o'tish mumkin, shuning uchun bu xabarlar isbot emas, signal.
- U boshqa oynalar yoki boshqa ekranlarni ko'ra olmaydi.

## Native agent qayerda kerak

Tauri bilan yetkazilgan kichik Rust agenti brauzer yonida ishlaydi va sahifa qila olmaydigan ishni bajaradi: sessiya faol bo'lganda ekranni yozib olish.

- U faqat o'qituvchi boshqaradigan sessiya boshlanganda ishga tushadi va sessiya tugaganda to'xtaydi.
- U o'quvchining parolini emas, server bergan sessiyaga bog'langan tokenni ishlatadi.
- U kadrlarni TLS orqali yuboradi va keraksiz narsani lokal saqlamaydi.

## Qarorni server qabul qiladi

\`\`\`text
hodisa (klient) -> API token + sessiya holatini tekshiradi -> siyosat dvigateli -> saqlash -> o'qituvchi ko'rinishi
\`\`\`

Sessiya siyosati serverda yashaydi: nima buzilish hisoblanadi, qachon ogohlantirish va qachon bloklash. Klient va agent faqat xabar beradi.

## Halol kelishuvlar

Proktoring aldash narxini oshiradi, uni imkonsiz qilmaydi. Buni mahsulotda ayting va o'quvchilarga nima yozib olinishi va nima uchunligini aniq tushuntiring.`,
    },
  },
  {
    id: 'self-hosting-ubuntu',
    title: {
      en: 'Self-Hosting Production Services on Ubuntu with Docker & Cloudflare Tunnels',
      uz: 'Ubuntu, Docker va Cloudflare Tunnel bilan production xizmatlarni o\u2018zingizda joylashtirish',
    },
    minutes: 5,
    tags: ['Docker', 'Ubuntu', 'Cloudflare'],
    body: {
      en: `## Why a homelab node

A single Ubuntu machine at home can run real services if you treat it like a server: repeatable setup, no open inbound ports, and backups you have actually restored.

## The shape of the setup

\`\`\`text
internet -> Cloudflare edge -> tunnel -> cloudflared (on the node) -> Docker network -> app
\`\`\`

- \`cloudflared\` makes an outbound connection to Cloudflare, so the router needs no port forwarding and the home IP stays hidden.
- Each service runs in its own container on a private Docker network.
- Only the reverse proxy or tunnel target is reachable from outside; databases are not.

## Habits that keep it boring

- Describe services in a compose file kept in version control.
- Keep secrets in environment files outside the repository, with tight file permissions.
- Use \`restart: unless-stopped\` and health checks, so a crash or reboot heals itself.
- Update images on a schedule, and read release notes before major versions.

## Backups and failure

Back up the database volumes off the machine, and test a restore. Then decide in advance what happens when the power or the line goes down: for a hobby service, a status page and an honest message is enough.`,
      uz: `## Nega homelab node

Uydagi bitta Ubuntu kompyuter real xizmatlarni ishlata oladi, agar uni serverdek tutsangiz: takrorlanadigan sozlash, ochiq kiruvchi portlarsiz va haqiqatan tiklab ko'rilgan zaxira nusxalar bilan.

## Sozlash ko'rinishi

\`\`\`text
internet -> Cloudflare edge -> tunnel -> cloudflared (nodeda) -> Docker tarmog'i -> ilova
\`\`\`

- \`cloudflared\` Cloudflare'ga chiquvchi ulanish ochadi, shuning uchun routerda port forwarding kerak emas va uy IP manzili yashirin qoladi.
- Har bir xizmat o'zining konteynerida, yopiq Docker tarmog'ida ishlaydi.
- Tashqaridan faqat reverse proxy yoki tunnel nishoni ochiq; bazalar ochiq emas.

## Hammasini zerikarli qiladigan odatlar

- Xizmatlarni versiyalar nazoratidagi compose faylida tavsiflang.
- Sirlarni repodan tashqaridagi env fayllarda, qat'iy ruxsatlar bilan saqlang.
- \`restart: unless-stopped\` va health checklardan foydalaning, shunda crash yoki reboot o'zi tuzaladi.
- Imidjlarni jadval bo'yicha yangilang va katta versiyalardan oldin release notes o'qing.

## Zaxira nusxa va nosozlik

Baza volumelarini kompyuterdan tashqariga zaxiralang va tiklashni sinab ko'ring. So'ng elektr yoki aloqa uzilganda nima bo'lishini oldindan hal qiling: hobbi xizmat uchun status sahifa va halol xabar yetarli.`,
    },
  },
]
