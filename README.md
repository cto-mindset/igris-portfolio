# igris.uz — Portfolio

Personal portfolio for **Dilshod Fayzullayev** (Dylan / `@cto-mindset`), Full-Stack & Systems Software Engineer and IT Mentor.

## Stack

- React 19, TypeScript, Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Lucide React
- Self-hosted `@fontsource-variable/inter` & `@fontsource-variable/jetbrains-mono`
- Vitest + Testing Library

## Commands

```sh
bun install
bun run dev      # Start local dev server
bun run test     # Run unit & component tests
bun run lint     # Run ESLint
bun run build    # Type-check and build production bundle
bun run preview  # Preview built bundle locally
```

## Editing Content

- **Site config, links, stack, mentorship, status items:** `src/config/site.ts`
- **UI labels (EN / UZ):** `src/config/copy.ts`
- **Projects & architecture modals:** `src/data/projects.ts` and `src/components/diagrams/Diagram.tsx`
- **Engineering notes:** `src/data/notes.ts`

## Optional Endpoints

See `.env.example`. Do not store any Telegram bot token or secret in `VITE_*` variables.

- `VITE_CONTACT_ENDPOINT`: Optional backend URL that accepts `POST` JSON `{ name, contact, projectType, message }` and returns `2xx` on success. When unset, the form opens Telegram with a prefilled message.
- `VITE_STATUS_URL`: Optional JSON endpoint for live infrastructure status in the navbar pill. Falls back to static config in `src/config/site.ts` when unset or unreachable.
