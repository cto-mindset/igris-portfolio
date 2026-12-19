# igris.uz Portfolio — Design

## Intent
A fast, minimalist single-page portfolio for Dilshod Fayzullayev (Dylan / @cto-mindset), Full-Stack & Systems Engineer and IT Mentor, hosted at `igris.uz`. It must look professional and distinct (Linear/Vercel-inspired), serve international clients (EN default) and Uzbek visitors (instant UZ), and showcase 5 real projects with inspectable architecture.

## Goals
- Single page, no router. Details open in accessible modals (`<dialog>`: focus trap, Esc, scroll lock).
- Sections: Navbar (+status pill), Hero, Projects (filter + Architecture modal), Tech Notes (+reader modal), Stack & Mentor, Contact (+form), Footer. Content exactly as in the user's original brief (copy, project list, links, footer text).
- Bilingual EN/UZ via small React context, persisted in `localStorage`; content stored as `{ en, uz }`.
- Zero external image dependencies: inline SVG logo mark and per-project SVG architecture diagrams.
- Good Lighthouse: no heavy deps. Only Tailwind v4 + lucide-react added. Fonts Inter + JetBrains Mono.

## Non-goals
- No backend, no secrets/tokens in the client bundle. No router, no CMS, no light theme, no analytics.
- No fabricated metrics (user counts, uptime numbers, benchmarks).

## Anti-goals
- Any bot token or secret reachable from the browser.
- A fake "live" status presented as measured data.
- Generic template look; heavy animation; ignoring `prefers-reduced-motion`.

## Constraints
- Existing Vite + React 19 + TS project, Bun lockfile. Add `tailwindcss`, `@tailwindcss/vite`, `lucide-react`.
- Palette: `#09090B` base, `#111113` card, `#18181B` hover, hairline `1px solid rgba(255,255,255,0.08)`. Dark only. One signature accent (emerald) used sparingly.
- File layout: `src/config/site.ts`, `src/data/projects.ts`, `src/data/notes.ts`, components `Navbar, Hero, ProjectsSection, ArchitectureModal, TechNotesSection, NoteReaderModal, StackAndMentor, ContactSection` (+ small shared helpers: i18n context, Modal, logo, diagrams).

## Decisions (made with the user)
- **Contact form:** no tokens. Full validation, loading state and rate-limit cooldown. If `VITE_CONTACT_ENDPOINT` (no secret) is set, POST JSON to it; otherwise open Telegram (`https://t.me/<telegramUsername>?text=...` prefilled) / fall back to `mailto:`, with a clear notice. A separate backend comes later.
- **Status pill:** static, from config in `site.ts`; no "last checked" text. If `VITE_STATUS_URL` is set later, fetch real state.
- **Content:** the builder writes EN + UZ project/architecture/notes text (technically plausible, no invented numbers); the user reviews afterward.
- **Links:** repo/live buttons only for `up4ever.me`, `algojava.igris.uz`, and the GitHub profile; other projects show none (user adds later in `projects.ts`).
- **Visual:** dark only, obsidian palette + one accent, reduced-motion respected.
- **Photo/CV:** none now. Typography-driven hero. SEO: title, meta description, Open Graph, JSON-LD `Person`, `lang` updated on language switch.

## Approaches considered
- **A. Modular SPA with `{en, uz}` data objects + small context + native `<dialog>` (chosen):** lightest, matches requested structure; adding a language means editing data.
- B. Markdown files + react-i18next: better for many languages/long posts, but heavier, against "fast/minimal".
- C. Single large `App.tsx`: fastest to write, breaks requested modularity.

## Left to the builder
Exact layout/spacing, diagram drawing, note body text (markdown-style rendering via a tiny in-house renderer, no markdown library), accent hue, copy-email toast implementation, popover a11y details, favicon from the logo mark.

## Appendix A — Source brief (verbatim content, authoritative)

Titles, summaries, tags, labels, links, and footer below are **fixed**; the builder writes only the EN/UZ architecture details (diagram, data-flow steps, security/performance highlights) and note bodies, plus the UZ translations (flag UZ text for native review).

- **Identity:** Dilshod Fayzullayev (Dylan / @cto-mindset), Full-Stack & Systems Software Engineer and IT Mentor, site `igris.uz`.
- **Navbar:** left geometric SVG mark + monospace `igris.uz`; links `Projects`, `Notes`, `Stack`, `Contact`; `EN | UZ` switch; status pill `All Systems Operational` (emerald pulse dot) opening a popover with: `igris.uz` (Edge), `algojava.igris.uz` (Online), `up4ever.me` (Online), `Ubuntu Homelab Node` (Cloudflare Tunnel).
- **Hero:** eyebrow `Full-Stack & Systems Engineer • Uzbekistan`; headline `Dilshod Fayzullayev`; subtitle `Building resilient Java/Spring backends, cross-platform Rust/Tauri desktop applications, and local-first AI systems under the igris.uz ecosystem.`; CTAs `Explore Architecture` (scroll to Projects) and `Send Message` (scroll to contact form); mono strip `Java 21 & Spring Boot` • `Rust & Tauri v2` • `React 19 & TypeScript` • `Self-Hosted Linux`.
- **Projects** (filters `All`, `Backend & Cloud`, `Desktop & Rust`, `AI & Civic Tech`; status badge `Production` / `Active Dev` / `Shipped`; button `Inspect Architecture`; modal = SVG diagram, data-flow steps, security/performance highlights, repo/live links):
  1. Up4Ever (`up4ever.me`) — online examination & anti-cheating platform: live teacher-controlled sessions, tab-switch enforcement, background Rust/Tauri screen-capture proctoring agent. Tags: Java, Spring Boot, PostgreSQL, React, Rust, Tauri.
  2. AlgoJava & AlgoJS (`algojava.igris.uz`) — offline-first desktop and web algorithmic problem-solving environment modeled after progressive coding tracks. Tags: Rust, Tauri v2, React, TypeScript, Java.
  3. Ellikqal'a Civic AI Infokiosk — municipal touchscreen self-service kiosk: offline Uzbek STT, AES-256-GCM encrypted SQLite FTS5 storage, thermal receipt printing, local/cloud RAG. Tags: Rust, Tauri v2, React 19, SQLite, Ollama.
  4. Flow Studio — visual flowchart programming IDE with step-by-step AST interpretation and live variable debugging. Tags: Rust, Tauri, TypeScript, AST.
  5. Zynex ID — centralized SSO and OAuth2 / OpenID Connect identity provider. Tags: Java, Spring Boot, Spring Security, PostgreSQL, Docker.
  (Category mapping is the builder's call: Up4Ever, Zynex ID → Backend & Cloud; AlgoJava, Flow Studio → Desktop & Rust; Ellikqal'a → AI & Civic Tech; a project may appear in more than one.)
- **Notes (3 cards, reading time + tags, opens `NoteReaderModal`):** "Architecting Offline-First Desktop Apps with Rust, Tauri v2, and SQLite WAL"; "Zero-Trust Anti-Cheating Proctoring: Bridging Web Exams with Native Rust Agents"; "Self-Hosting Production Services on Ubuntu with Docker & Cloudflare Tunnels".
- **Stack grid (4 columns):** Backend & Distributed, Desktop & Systems, Frontend & UI, Data & Infrastructure (items chosen from the technologies above).
- **Experience & Mentorship:** Software Engineering student at TATU (3rd year); Founder at Zynex / Dylan Labs; IT Programming Mentor teaching Web Development (HTML/CSS/JS) and UI/UX (Figma) across 4 student cohorts under the Al-Xorazmiy vorislari program.
- **Contact:** email `fullstack.dev.uz@gmail.com` (one-click copy + mailto, toast); GitHub `https://github.com/cto-mindset/`; Upwork `https://www.upwork.com/freelancers/~018d072c1a9ce9a5f2?mp_source=share`; LinkedIn `https://www.linkedin.com/in/cto-mindset`; Telegram `telegramUsername` in `src/config/site.ts`, default `@cto_mindset`.
- **Form fields:** Name, Email or @Telegram, Project Type (selector), Message.
- **Footer:** `© 2026 igris.uz — Dilshod Fayzullayev. Built with React, TypeScript & Tailwind CSS.`

## Appendix B — Builder-check calls (my proposals, not user decisions)
- Endpoint contract: `POST` JSON `{name, contact, projectType, message}`, `Content-Type: application/json`; any 2xx = success, otherwise show error + offer Telegram/mailto fallback. Cooldown 60 s, kept in `localStorage`.
- Hosting: static site at domain root `https://igris.uz/` (canonical URL); no OG image at launch (title/description OG tags only).
- `site.ts` holds all URLs, email, Telegram username, and the status-pill entries.
