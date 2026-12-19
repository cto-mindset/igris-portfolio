# igris.uz Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the single-page bilingual (EN/UZ) dark portfolio for igris.uz described in the spec.

**Architecture:** Modular Vite SPA. Content lives in `{en, uz}` data objects (`src/config`, `src/data`). A small `I18nProvider` context persists language in `localStorage`. One reusable `Modal` built on native `<dialog>` serves the Architecture and Note modals. Pure logic (form validation, cooldown, project filter, language persistence, markdown-lite rendering) lives in testable `src/lib/*` modules.

**Tech Stack:** React 19, TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`), lucide-react, Vitest + Testing Library (dev only), Bun.

**Spec:** `docs/superpowers/specs/2026-12-16-igris-portfolio-design.md` (Appendix A holds the fixed copy; read it before every task).

## Global Constraints
- Palette: base `#09090B`, card `#111113`, hover `#18181B`, border `1px solid rgba(255,255,255,0.08)`; dark only; one emerald accent.
- Fonts: Inter + JetBrains Mono (self-hosted via `@fontsource-variable/inter` and `@fontsource-variable/jetbrains-mono`, no CDN).
- Only added runtime deps: `lucide-react` (+ fontsource packages). No router, no markdown lib, no token/secret in client code.
- `localStorage` keys: `igris.lang` (`"en"|"uz"`, default `"en"`), `igris.contact.cooldownUntil` (epoch ms).
- Copy in Spec Appendix A is verbatim. No invented metrics. UZ text carries a `// TODO: native review` comment at the top of each data file.
- Repo/live links only for `up4ever.me`, `algojava.igris.uz`, GitHub profile; other projects omit them.
- Respect `prefers-reduced-motion`. Modals: Esc closes, focus returns to trigger, body scroll locked.
- Footer: `© 2026 igris.uz — Dilshod Fayzullayev. Built with React, TypeScript & Tailwind CSS.`

## Review Focus
- Corrupt/unknown `igris.lang` value in storage → falls back to `en`.
- `localStorage` unavailable (throws) → app still works, no crash.
- Contact form: whitespace-only fields, invalid email/handle, message over 2000 chars → inline errors, no submit.
- `VITE_CONTACT_ENDPOINT` returns non-2xx or network failure → error notice + Telegram/mailto fallback, cooldown not started.
- Double-submit during loading or during cooldown (including after page reload) → ignored.

## File Structure
- `src/lib/i18n.tsx` — `I18nProvider`, `useI18n()`, `type Lang`, `type L10n<T> = { en: T; uz: T }`, `pick`.
- `src/lib/contact.ts` — `validateContact`, `buildTelegramUrl`, `buildMailto`, `cooldownRemaining`, `startCooldown`, `submitContact`.
- `src/lib/filter.ts` — `filterProjects`.
- `src/lib/markdownLite.tsx` — `renderMarkdownLite`.
- `src/config/site.ts`, `src/data/projects.ts`, `src/data/notes.ts` — content.
- `src/components/*` — as listed in spec, plus `Modal.tsx`, `Logo.tsx`, `diagrams/*.tsx`, `Footer.tsx`, `Toast.tsx`.
- `src/index.css` — Tailwind import, `@theme` tokens, base styles. `index.html` — SEO meta, JSON-LD.

---

### Task 1: Tooling and theme foundation

**Files:**
- Modify: `package.json`, `vite.config.ts`, `src/index.css`, `src/main.tsx`, `index.html`, `src/App.tsx`
- Delete: `src/App.css`, `src/assets/{hero.png,react.svg,vite.svg}`
- Create: `vitest.config.ts`, `src/test/setup.ts`, `src/App.test.tsx`

**Interfaces:**
- Produces: `bun run test` (Vitest, jsdom), `bun run build`; Tailwind tokens `--color-base`, `--color-card`, `--color-hover`, `--color-hairline`, `--color-accent`, `--font-sans`, `--font-mono`; `<App />` rendering `<main id="top">`.

- [ ] **Step 1:** `bun add lucide-react tailwindcss @tailwindcss/vite @fontsource-variable/inter @fontsource-variable/jetbrains-mono` and `bun add -d vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event`.
- [ ] **Step 2: Write failing test** `src/App.test.tsx`: renders `<App />` and asserts `document.querySelector("main#top")` exists and `document.documentElement.classList.contains("dark")` is not required (dark is default; assert `document.body` has class `bg-base`).
- [ ] **Step 3:** Run `bun run test` → FAIL.
- [ ] **Step 4:** Configure `@tailwindcss/vite` plugin and vitest (jsdom, setup file importing jest-dom); add `"test": "vitest run"` script; define tokens in `@theme`; set `html { scroll-behavior: smooth }` disabled under reduced motion; strip template files; `App` renders empty `<main id="top">`.
- [ ] **Step 5:** `bun run test` → PASS; `bun run build` → succeeds.
- [ ] **Step 6:** Commit `chore: tailwind v4, vitest, theme tokens`.

### Task 2: i18n context and content types

**Files:** Create `src/lib/i18n.tsx`, `src/lib/i18n.test.tsx`

**Interfaces:**
- Produces: `type Lang = "en" | "uz"`; `type L10n<T = string> = { en: T; uz: T }`; `function I18nProvider({children}): JSX.Element`; `function useI18n(): { lang: Lang; setLang(l: Lang): void; t<T>(v: L10n<T>): T }`. Sets `document.documentElement.lang`.

- [ ] **Step 1: Failing tests:** (a) default is `en` with empty storage; (b) `setLang("uz")` writes `igris.lang="uz"` and `t({en:"a",uz:"b"})` returns `"b"`, and `<html lang>` is `uz`; (c) storage value `"xx"` → `en`; (d) `localStorage.getItem` throwing → `en`, `setLang` does not throw.
- [ ] **Step 2:** Run `bun run test src/lib/i18n.test.tsx` → FAIL.
- [ ] **Step 3:** Implement per Interfaces; wrap all storage access in try/catch.
- [ ] **Step 4:** Run → PASS. Commit `feat: i18n context`.

### Task 3: Content config and data

**Files:** Create `src/config/site.ts`, `src/data/projects.ts`, `src/data/notes.ts`, `src/data/data.test.ts`

**Interfaces:**
- Consumes: `L10n` from Task 2.
- Produces:
  - `site: { domain; name; handle; email; telegramUsername: string /* "cto_mindset" */; links: {github, upwork, linkedin}; status: { summary: L10n; items: {host: string; state: L10n; kind: "edge"|"online"|"tunnel"}[] } ; contactEndpoint?: string /* import.meta.env.VITE_CONTACT_ENDPOINT */; statusUrl?: string }`; `projectTypes: L10n[]`; `stack: {title: L10n; items: string[]}[]` (4 groups); `mentor: ...`; `strip: string[]`.
  - `type Category = "backend" | "desktop" | "ai"`; `type Project = { id; name; host?: string; category: Category[]; status: "production"|"active"|"shipped"; summary: {problem: L10n; solution: L10n}; tags: string[]; links: {live?: string; repo?: string}; architecture: Architecture }`.
  - `type Architecture = { diagram: DiagramId; flow: L10n<string[]>; security: L10n<string[]>; performance: L10n<string[]> }`; `type DiagramId = "up4ever"|"algo"|"kiosk"|"flow"|"zynex"`.
  - `type Note = { id; title: L10n; minutes: number; tags: string[]; body: L10n }` (body is markdown-lite: `##` headings, paragraphs, `-` lists, fenced code).
  - Export `projects: Project[]` (5, ids `up4ever, algojava, kiosk, flowstudio, zynex`) and `notes: Note[]` (3).

- [ ] **Step 1: Failing test** `data.test.ts`: 5 projects with exact names from spec Appendix A; every project has non-empty en and uz for every L10n field; `links.live`/`links.repo` present only for `up4ever` and `algojava` (GitHub profile as `repo` fallback allowed there); 3 notes with exact titles; `site.email === "fullstack.dev.uz@gmail.com"`; `site.telegramUsername === "cto_mindset"`; status items list the four hosts from the spec.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Write data (architecture flow/security/performance text and note bodies are written by the builder, no invented numbers). **Step 4:** Run → PASS. Commit `feat: site config and content data`.

### Task 4: Pure logic — filter, contact, markdown-lite

**Files:** Create `src/lib/filter.ts`, `src/lib/contact.ts`, `src/lib/markdownLite.tsx` and a `.test` for each.

**Interfaces:**
- `filterProjects(list: Project[], cat: Category | "all"): Project[]`
- `type ContactInput = { name: string; contact: string; projectType: string; message: string }`
- `validateContact(i: ContactInput): Partial<Record<keyof ContactInput, "required" | "invalid" | "tooLong">>` — contact must be an email or `@handle` (`/^@?[A-Za-z0-9_]{5,32}$/` for handles); message ≤ 2000 chars; trimmed.
- `buildTelegramUrl(username: string, i: ContactInput): string` (`https://t.me/<username>?text=<encoded>`); `buildMailto(email: string, i: ContactInput): string`.
- `cooldownRemaining(now?: number): number` (seconds, reads `igris.contact.cooldownUntil`, 0 on storage failure); `startCooldown(now?: number, seconds = 60): void`.
- `submitContact(endpoint: string | undefined, i: ContactInput, fetchImpl = fetch): Promise<"sent" | "fallback" | "error">` — with endpoint: POST JSON `{name, contact, projectType, message}`; 2xx → `"sent"`, else/throw → `"error"`; without endpoint → `"fallback"`. Never starts cooldown itself.
- `renderMarkdownLite(src: string): ReactNode` — supports `##`, `###`, paragraphs, `-` lists, fenced code, `` `inline` ``; no HTML injection (text nodes only).

- [ ] **Step 1: Failing tests** (names): `filterProjects all returns 5`; `filterProjects desktop returns algojava and flowstudio`; `validate flags whitespace-only fields as required`; `validate accepts email and @handle, rejects "hi"`; `validate flags 2001-char message tooLong`; `buildTelegramUrl encodes text`; `cooldown is 0 with no storage, 60 after start, 0 when getItem throws`; `submitContact sends JSON and returns sent on 200`; `returns error on 500 and on rejected fetch`; `returns fallback with no endpoint`; `markdown renders heading, list, code, and escapes "<script>"`.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement per Interfaces. **Step 4:** Run → PASS. Commit `feat: filter, contact and markdown-lite logic`.

### Task 5: Shell — Logo, Modal, Toast, Navbar with status popover

**Files:** Create `src/components/{Logo,Modal,Toast,Navbar}.tsx`, `Navbar.test.tsx`, `Modal.test.tsx`; modify `src/App.tsx`, `index.html` (favicon from logo, fonts).

**Interfaces:**
- `Logo({size?: number}): JSX.Element` (inline SVG geometric mark).
- `Modal({open: boolean; onClose(): void; title: string; children}): JSX.Element` — native `<dialog>`, `showModal()`, Esc/backdrop close, restores focus, locks body scroll.
- `useToast(): { show(msg: string): void }` with `<ToastProvider>`; announces via `role="status"`.
- `Navbar()` — mark + mono `igris.uz`; anchor links `#projects #notes #stack #contact`; `EN | UZ` buttons (`aria-pressed`); status pill button (`aria-expanded`) opening popover listing `site.status.items`; Esc/outside click closes popover. Fixed with blur backdrop; mobile: links collapse into a compact menu.

- [ ] **Step 1: Failing tests:** Modal opens with title and closes on Esc and on close button, calling `onClose`; Navbar renders four links, clicking `UZ` changes link labels and `aria-pressed`, clicking the pill shows all four hosts and `All Systems Operational`.
- [ ] **Step 2:** FAIL → **Step 3:** implement → **Step 4:** PASS. Commit `feat: navbar, modal, toast, logo`.

### Task 6: Hero

**Files:** Create `src/components/Hero.tsx`, `Hero.test.tsx`

**Interfaces:** `Hero()` — eyebrow, h1 `Dilshod Fayzullayev`, subtitle, CTAs (`href="#projects"`, `href="#contact"`), mono strip from `site.strip`; subtle geometric/grid background via CSS only.

- [ ] **Step 1: Failing test:** h1 text exact; both CTAs have correct hrefs; UZ mode changes the CTA labels; strip shows 4 items. **Step 2–4:** FAIL → implement → PASS. Commit `feat: hero`.

### Task 7: Projects, diagrams, Architecture modal

**Files:** Create `src/components/{ProjectsSection,ArchitectureModal}.tsx`, `src/components/diagrams/{Up4EverDiagram,AlgoDiagram,KioskDiagram,FlowDiagram,ZynexDiagram,index}.tsx`, tests.

**Interfaces:**
- Consumes: `projects`, `filterProjects`, `Modal`, `useI18n`.
- `DiagramFor({id: DiagramId}): JSX.Element` (inline SVG, `role="img"` with `aria-label`, uses CSS vars for colors, scales to container).
- `ProjectsSection()` — `<section id="projects">`, filter pills (`aria-pressed`) `All | Backend & Cloud | Desktop & Rust | AI & Civic Tech`, cards with status badge, problem/solution, tags, `Inspect Architecture` button.
- `ArchitectureModal({project: Project | null; onClose(): void})` — diagram, numbered flow steps, security and performance lists, live/repo links only when present.

- [ ] **Step 1: Failing tests:** 5 cards initially; clicking `Desktop & Rust` shows exactly AlgoJava and Flow Studio; clicking `Inspect Architecture` on Up4Ever opens a dialog containing an `img` with the diagram label, flow list items, and a link to `https://up4ever.me`-prefixed URL; Zynex dialog contains no `a[href]` live/repo links; Esc closes.
- [ ] **Step 2–4:** FAIL → implement → PASS. Commit `feat: projects and architecture modal`.

### Task 8: Tech notes and reader modal

**Files:** Create `src/components/{TechNotesSection,NoteReaderModal}.tsx`, tests.

**Interfaces:** `TechNotesSection()` — `<section id="notes">`, 3 compact cards (title, `N min read` / `N daqiqa`, tags). `NoteReaderModal({note: Note | null; onClose(): void})` — renders `renderMarkdownLite(t(note.body))`.

- [ ] **Step 1: Failing tests:** 3 titles exact; click opens dialog with the note title as heading and at least one rendered `h2`; switching to UZ shows the UZ title. **Step 2–4.** Commit `feat: tech notes`.

### Task 9: Stack and Mentor, Footer

**Files:** Create `src/components/{StackAndMentor,Footer}.tsx`, tests.

**Interfaces:** `StackAndMentor()` — `<section id="stack">`, 4-column grid (collapses to 2/1), experience block with TATU, Zynex / Dylan Labs, mentor line (4 cohorts, Al-Xorazmiy vorislari). `Footer()` exact footer text.

- [ ] **Step 1: Failing tests:** 4 column titles; text contains `TATU`, `Al-Xorazmiy vorislari`, `4`; footer text exact string. **Step 2–4.** Commit `feat: stack, mentorship, footer`.

### Task 10: Contact section and form

**Files:** Create `src/components/ContactSection.tsx`, `ContactSection.test.tsx`

**Interfaces:**
- Consumes: `validateContact`, `submitContact`, `buildTelegramUrl`, `buildMailto`, `cooldownRemaining`, `startCooldown`, `site`, `useToast`.
- `ContactSection()` — `<section id="contact">`; left: copy-email button (`navigator.clipboard.writeText`, toast `Email copied`/UZ equivalent, falls back to selecting text if clipboard missing), mailto, GitHub, Upwork, LinkedIn, Telegram links (external links `rel="noopener noreferrer"`). Right: form (`Name`, `Email or @Telegram`, `Project Type` select from `projectTypes`, `Message`) with inline errors (`aria-invalid`, `aria-describedby`), loading state, cooldown countdown on the button, notice when no endpoint is configured ("Opens Telegram with your message prefilled"). On `"fallback"`: `window.open(telegramUrl)` and start cooldown; `"sent"`: toast + reset + cooldown; `"error"`: error notice with Telegram and mailto fallback links, no cooldown.

- [ ] **Step 1: Failing tests:** submitting empty form shows 3 required errors and calls nothing; valid data with no endpoint calls `window.open` with a `t.me/cto_mindset` URL then the button is disabled with countdown; endpoint set + mocked 500 → error notice, fallback links present, button enabled; copy button writes `fullstack.dev.uz@gmail.com` and shows toast; pre-seeded future cooldown disables submit on mount; second click while loading triggers one request.
- [ ] **Step 2–4:** FAIL → implement → PASS. Commit `feat: contact section and form`.

### Task 11: Assembly, SEO, polish, verification

**Files:** Modify `src/App.tsx`, `index.html`, `src/index.css`; create `public/favicon.svg`, `public/robots.txt`; Create `.env.example`, update `README.md`.

- [ ] **Step 1: Failing test** in `src/App.test.tsx`: App renders sections with ids `projects notes stack contact`, wrapped in `I18nProvider` and `ToastProvider`; `document.title` contains `Dilshod Fayzullayev`.
- [ ] **Step 2:** FAIL → **Step 3:** compose the page in order Navbar, Hero, Projects, Notes, Stack, Contact, Footer; add `<title>`, meta description, canonical `https://igris.uz/`, Open Graph (no image), JSON-LD `Person` (name, url, sameAs: GitHub, LinkedIn, Upwork); `scroll-margin-top` on sections; skip-link; visible focus rings; reduced-motion CSS. `.env.example` lists `VITE_CONTACT_ENDPOINT=` and `VITE_STATUS_URL=` only. README: how to run, edit content, add endpoint.
- [ ] **Step 4:** `bun run test` → all PASS; `bun run lint` → clean; `bun run build` → succeeds, report gzipped JS size (expect well under 200 kB).
- [ ] **Step 5:** Run `bun run dev`, check at 375 px, 768 px, 1440 px: no horizontal scroll, modals usable by keyboard, EN/UZ switch persists on reload. Fix issues found.
- [ ] **Step 6:** Commit `feat: assemble page, SEO and docs`.
