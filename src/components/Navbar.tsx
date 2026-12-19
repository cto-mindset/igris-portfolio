import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Logo } from './Logo'
import { site, type StatusKind } from '../config/site'
import { ui } from '../config/copy'
import { useI18n, type L10n, type Lang } from '../lib/i18n'

const links = ['projects', 'notes', 'stack', 'contact'] as const
type SectionId = (typeof links)[number]

type StatusFeed = {
  summary: L10n
  items: { host: string; state: L10n; kind: StatusKind }[]
}

function isL10n(v: unknown): v is L10n {
  return (
    Boolean(v) &&
    typeof v === 'object' &&
    typeof (v as L10n).en === 'string' &&
    typeof (v as L10n).uz === 'string'
  )
}

function parseStatusFeed(raw: unknown): StatusFeed | null {
  if (!raw || typeof raw !== 'object') return null
  const data = raw as { summary?: unknown; items?: unknown }
  const summary = isL10n(data.summary) ? data.summary : site.status.summary
  let items = site.status.items
  if (Array.isArray(data.items)) {
    const valid = data.items.filter(
      (x): x is { host: string; state: L10n; kind: StatusKind } =>
        Boolean(x) &&
        typeof x === 'object' &&
        typeof (x as { host?: unknown }).host === 'string' &&
        isL10n((x as { state?: unknown }).state),
    )
    if (valid.length > 0) items = valid
  }
  return { summary, items }
}

function StatusPill({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const { t } = useI18n()
  const [feed, setFeed] = useState<StatusFeed>(() => ({
    summary: site.status.summary,
    items: site.status.items,
  }))

  useEffect(() => {
    const url = site.statusUrl
    if (!url) return
    const ctrl = new AbortController()
    fetch(url, { signal: ctrl.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        const parsed = parseStatusFeed(json)
        if (parsed) setFeed(parsed)
      })
      .catch(() => {
        /* static config stays active on failure or abort */
      })
    return () => ctrl.abort()
  }, [])

  return (
    <div className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="status-popover"
        onClick={onToggle}
        className="hairline flex h-8 items-center gap-2 rounded-[4px] bg-card px-2.5 font-mono text-xs text-muted transition-colors hover:border-hairline-strong hover:bg-surface hover:text-ink"
      >
        <span className="pulse-dot relative size-1.5 rounded-full bg-live text-live" aria-hidden />
        <span className="hidden sm:inline">{t(feed.summary)}</span>
        <span className="sr-only sm:hidden">{t(feed.summary)}</span>
      </button>
      {open && (
        <div
          id="status-popover"
          role="region"
          aria-label={t(ui.nav.systems)}
          className="surface-card absolute right-0 top-full z-50 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-md border-hairline-strong p-2"
        >
          <div className="flex items-center justify-between px-2.5 pb-2 pt-1">
            <p className="label-mono">{t(ui.nav.systems)}</p>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-live">
              <span className="size-1 rounded-full bg-live" aria-hidden />
              {t(feed.summary)}
            </span>
          </div>
          <ul className="space-y-0.5 border-t border-hairline pt-1.5">
            {feed.items.map((s) => (
              <li
                key={s.host}
                className="flex items-center justify-between gap-3 rounded-sm px-2.5 py-2 text-sm transition-colors hover:bg-surface"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <span className="size-1.5 shrink-0 rounded-full bg-live" aria-hidden />
                  <span className="truncate font-mono text-[0.8125rem] text-ink">{s.host}</span>
                </span>
                <span className="tabular shrink-0 font-mono text-[11px] text-muted">{t(s.state)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

function LangSwitch() {
  const { lang, setLang, t } = useI18n()
  return (
    <div
      role="group"
      aria-label={t(ui.nav.language)}
      className="hairline flex h-8 items-center rounded-[4px] bg-card p-0.5 font-mono text-xs"
    >
      {(['en', 'uz'] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`h-full rounded-[3px] px-2 transition-colors ${
            lang === l ? 'bg-surface text-ink' : 'text-muted hover:text-ink'
          }`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

export function Navbar() {
  const { t } = useI18n()
  const [panel, setPanel] = useState<'none' | 'status' | 'menu'>('none')
  const [active, setActive] = useState<SectionId | null>(null)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (panel === 'none') return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPanel('none')
    }
    const onDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setPanel('none')
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onDown)
    }
  }, [panel])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const els = links.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null)
    if (els.length === 0) return

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id as SectionId)
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    )
    for (const el of els) obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-40 border-b border-hairline bg-obsidian/92 backdrop-blur-sm"
    >
      <div className="container-x flex h-14 items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-ink transition-opacity hover:opacity-85"
          aria-label="igris.uz"
        >
          <Logo size={20} />
          <span className="font-mono text-sm font-medium tracking-[-0.02em]">igris.uz</span>
        </a>

        <nav aria-label="Primary" className="hidden h-full items-center gap-7 md:flex">
          {links.map((l) => {
            const isActive = active === l
            return (
              <a
                key={l}
                href={`#${l}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative flex h-full items-center text-sm transition-colors ${
                  isActive
                    ? 'text-ink after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-accent'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {t(ui.nav[l])}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <LangSwitch />
          <StatusPill
            open={panel === 'status'}
            onToggle={() => setPanel((p) => (p === 'status' ? 'none' : 'status'))}
          />
          <button
            type="button"
            className="hairline flex size-8 items-center justify-center rounded-[4px] bg-card text-muted transition-colors hover:border-hairline-strong hover:text-ink md:hidden"
            aria-expanded={panel === 'menu'}
            aria-label={t(ui.nav.menu)}
            onClick={() => setPanel((p) => (p === 'menu' ? 'none' : 'menu'))}
          >
            {panel === 'menu' ? <X size={16} aria-hidden /> : <Menu size={16} aria-hidden />}
          </button>
        </div>
      </div>

      {panel === 'menu' && (
        <nav
          aria-label="Mobile"
          className="container-x flex flex-col gap-1 border-t border-hairline bg-obsidian py-3 md:hidden"
        >
          {links.map((l) => (
            <a
              key={l}
              href={`#${l}`}
              onClick={() => setPanel('none')}
              className="rounded-sm px-2 py-2.5 text-sm text-muted transition-colors hover:bg-surface hover:text-ink"
            >
              {t(ui.nav[l])}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
