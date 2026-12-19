import { useState } from 'react'
import { ArrowDownRight, Send } from 'lucide-react'
import { site } from '../config/site'
import { ui } from '../config/copy'
import { useI18n, type L10n } from '../lib/i18n'

type LayerId = 'edge' | 'backend' | 'desktop' | 'ai'

const LAYERS: { id: LayerId; label: L10n; note: L10n }[] = [
  {
    id: 'edge',
    label: { en: 'Edge', uz: 'Edge' },
    note: {
      en: 'Outbound Cloudflare Tunnel exposes self-hosted Docker services with zero open inbound router ports.',
      uz: "Chiquvchi Cloudflare Tunnel uy routerida port ochmasdan Docker xizmatlarini tashqariga chiqaradi.",
    },
  },
  {
    id: 'backend',
    label: { en: 'Backend', uz: 'Backend' },
    note: {
      en: 'Java 21 & Spring Boot enforce session policies and centralized OAuth2 / OIDC identity backed by PostgreSQL.',
      uz: "Java 21 va Spring Boot PostgreSQL asosida sessiya qoidalari hamda markazlashgan OAuth2 / OIDC identifikatsiyasini boshqaradi.",
    },
  },
  {
    id: 'desktop',
    label: { en: 'Desktop', uz: 'Desktop' },
    note: {
      en: 'Rust & Tauri v2 host native proctoring capture, isolated code runners, and step-by-step AST debugging.',
      uz: "Rust va Tauri v2 native proktoring yozuvi, izolyatsiyalangan kod ishga tushiruvchisi va qadamma-qadam AST debaggerini bajaradi.",
    },
  },
  {
    id: 'ai',
    label: { en: 'Local AI', uz: 'Lokal AI' },
    note: {
      en: 'On-device Uzbek STT, Ollama RAG, and AES-256-GCM encrypted SQLite FTS5 run offline by default.',
      uz: "Qurilmada ishlovchi o'zbekcha STT, Ollama RAG va AES-256-GCM shifrlangan SQLite FTS5 internetsiz ishlaydi.",
    },
  },
]

function EcosystemDiagram({
  label,
  active,
  onSelect,
}: {
  label: string
  active: LayerId
  onSelect: (l: LayerId) => void
}) {
  const strokeFor = (l: LayerId) => (active === l ? 'stroke-accent' : 'stroke-hairline-strong')
  const titleFill = (l: LayerId) => (active === l ? 'fill-ink' : 'fill-ink/85')
  const tagFill = (l: LayerId) => (active === l ? 'fill-accent' : 'fill-faint')
  const opFor = (l: LayerId) => (active === l ? 1 : 0.72)

  return (
    <svg viewBox="0 0 560 400" role="img" aria-label={label} className="h-auto w-full">
      <defs>
        <marker id="eco-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0L8 4L0 8Z" className="fill-muted" />
        </marker>
      </defs>

      {/* Architectural corner registration ticks */}
      <path d="M8 18V8H18 M542 8H552V18 M8 382V392H18 M542 392H552V382" fill="none" className="stroke-hairline-strong" strokeWidth="1" />

      {/* Layer 1: Edge & Ingress */}
      <g
        style={{ opacity: opFor('edge'), transition: 'opacity 180ms ease', cursor: 'pointer' }}
        onMouseEnter={() => onSelect('edge')}
        onClick={() => onSelect('edge')}
      >
        <text x="20" y="29" className={tagFill('edge')} fontFamily="var(--font-mono)" fontSize="10.5">
          01 // EDGE &amp; ZERO-TRUST INGRESS
        </text>
        <rect x="20" y="40" width="154" height="50" rx="3" className={`fill-card ${strokeFor('edge')}`} strokeWidth={active === 'edge' ? 1.35 : 1} />
        <circle cx="34" cy="58" r="2.75" className="fill-accent" />
        <text x="45" y="61" className={titleFill('edge')} fontFamily="var(--font-mono)" fontSize="12" fontWeight="500">
          igris.uz
        </text>
        <text x="34" y="79" className="fill-muted" fontFamily="var(--font-mono)" fontSize="10">
          Edge · React 19 + TS
        </text>

        <rect x="216" y="40" width="164" height="50" rx="3" className={`fill-card ${strokeFor('edge')}`} strokeWidth={active === 'edge' ? 1.35 : 1} />
        <text x="230" y="61" className={titleFill('edge')} fontFamily="var(--font-mono)" fontSize="12" fontWeight="500">
          Cloudflare Tunnel
        </text>
        <text x="230" y="79" className={tagFill('edge')} fontFamily="var(--font-mono)" fontSize="10">
          cloudflared outbound
        </text>

        <rect x="418" y="40" width="122" height="50" rx="3" className={`fill-card ${strokeFor('edge')}`} strokeWidth={active === 'edge' ? 1.35 : 1} />
        <circle cx="432" cy="58" r="2.75" className="fill-accent" />
        <text x="443" y="61" className={titleFill('edge')} fontFamily="var(--font-mono)" fontSize="11.5" fontWeight="500">
          Ubuntu Node
        </text>
        <text x="432" y="79" className="fill-muted" fontFamily="var(--font-mono)" fontSize="10">
          Docker compose
        </text>

        {['M174 65H214', 'M380 65H416'].map((d) => (
          <g key={d} fill="none">
            <path d={d} pathLength={1} className="draw-line stroke-hairline-strong" strokeWidth="1.2" />
            <path d={d} className={active === 'edge' ? 'flow-dash stroke-accent' : 'stroke-faint'} strokeWidth="1.35" markerEnd="url(#eco-arr)" />
          </g>
        ))}
      </g>

      {/* Spine from Node down to Backend */}
      <path d="M479 90V126" fill="none" className="draw-line stroke-hairline-strong" strokeWidth="1.2" pathLength={1} />
      <path d="M479 90V126" fill="none" className={active === 'edge' || active === 'backend' ? 'flow-dash stroke-accent' : 'stroke-faint'} strokeWidth="1.35" />
      <path d="M111 126H479" fill="none" className="stroke-hairline-strong" strokeWidth="1.2" />

      {/* Layer 2: Backend & Identity */}
      <g
        style={{ opacity: opFor('backend'), transition: 'opacity 180ms ease', cursor: 'pointer' }}
        onMouseEnter={() => onSelect('backend')}
        onClick={() => onSelect('backend')}
      >
        <text x="20" y="119" className={tagFill('backend')} fontFamily="var(--font-mono)" fontSize="10.5">
          02 // BACKEND &amp; IDENTITY
        </text>
        <rect
          x="20"
          y="132"
          width="520"
          height="112"
          rx="3"
          className={`fill-obsidian/80 ${active === 'backend' ? 'stroke-accent/55' : 'stroke-hairline'}`}
          strokeDasharray="4 4"
        />

        <rect x="34" y="148" width="154" height="80" rx="3" className={`fill-card ${strokeFor('backend')}`} strokeWidth={active === 'backend' ? 1.35 : 1} />
        <circle cx="48" cy="168" r="2.75" className="fill-accent" />
        <text x="59" y="171" className={titleFill('backend')} fontFamily="var(--font-mono)" fontSize="12" fontWeight="500">
          up4ever.me
        </text>
        <text x="48" y="191" className="fill-muted" fontFamily="var(--font-mono)" fontSize="10">
          Java 21 · Spring Boot
        </text>
        <text x="48" y="210" className="fill-faint" fontFamily="var(--font-mono)" fontSize="9.75">
          exams + proctoring API
        </text>

        <rect x="203" y="148" width="154" height="80" rx="3" className={`fill-card ${strokeFor('backend')}`} strokeWidth={active === 'backend' ? 1.35 : 1} />
        <text x="217" y="171" className={titleFill('backend')} fontFamily="var(--font-mono)" fontSize="12" fontWeight="500">
          Zynex ID
        </text>
        <text x="217" y="191" className="fill-muted" fontFamily="var(--font-mono)" fontSize="10">
          Spring Security · OIDC
        </text>
        <text x="217" y="210" className={tagFill('backend')} fontFamily="var(--font-mono)" fontSize="9.75">
          SSO · OAuth2 tokens
        </text>

        <rect x="372" y="148" width="154" height="80" rx="3" className={`fill-card ${strokeFor('backend')}`} strokeWidth={active === 'backend' ? 1.35 : 1} />
        <text x="386" y="171" className={titleFill('backend')} fontFamily="var(--font-mono)" fontSize="12" fontWeight="500">
          PostgreSQL
        </text>
        <text x="386" y="191" className="fill-muted" fontFamily="var(--font-mono)" fontSize="10">
          ACID · Docker volume
        </text>
        <text x="386" y="210" className="fill-faint" fontFamily="var(--font-mono)" fontSize="9.75">
          sessions, users, audit
        </text>

        <path d="M188 188H203" fill="none" className={active === 'backend' ? 'stroke-accent' : 'stroke-hairline-strong'} strokeWidth="1.25" />
        <path d="M357 188H372" fill="none" className={active === 'backend' ? 'stroke-accent' : 'stroke-hairline-strong'} strokeWidth="1.25" />
      </g>

      {/* Connector lines to Desktop & Local AI */}
      <path d="M111 228V282" fill="none" className={active === 'desktop' ? 'flow-dash stroke-accent' : 'stroke-hairline-strong'} strokeWidth="1.25" strokeDasharray="3 3" />
      <path d="M414 244V282" fill="none" className={active === 'ai' ? 'flow-dash stroke-accent' : 'stroke-hairline-strong'} strokeWidth="1.25" strokeDasharray="3 3" />

      {/* Layer 3a: Desktop Runtime */}
      <g
        style={{ opacity: opFor('desktop'), transition: 'opacity 180ms ease', cursor: 'pointer' }}
        onMouseEnter={() => onSelect('desktop')}
        onClick={() => onSelect('desktop')}
      >
        <text x="20" y="271" className={tagFill('desktop')} fontFamily="var(--font-mono)" fontSize="10.5">
          03 // DESKTOP SYSTEMS
        </text>
        <rect x="20" y="282" width="252" height="98" rx="3" className={`fill-card ${strokeFor('desktop')}`} strokeWidth={active === 'desktop' ? 1.35 : 1} />
        <text x="36" y="306" className={titleFill('desktop')} fontFamily="var(--font-mono)" fontSize="12" fontWeight="500">
          Rust &amp; Tauri v2 Runtime
        </text>
        <text x="36" y="326" className={tagFill('desktop')} fontFamily="var(--font-mono)" fontSize="10">
          algojava.igris.uz · Flow Studio
        </text>
        <text x="36" y="346" className="fill-muted" fontFamily="var(--font-mono)" fontSize="10">
          native capture · AST interpreter
        </text>
        <text x="36" y="364" className="fill-faint" fontFamily="var(--font-mono)" fontSize="9.75">
          offline-first tracks + runner
        </text>
      </g>

      {/* Layer 3b: Local-First AI */}
      <g
        style={{ opacity: opFor('ai'), transition: 'opacity 180ms ease', cursor: 'pointer' }}
        onMouseEnter={() => onSelect('ai')}
        onClick={() => onSelect('ai')}
      >
        <text x="288" y="271" className={tagFill('ai')} fontFamily="var(--font-mono)" fontSize="10.5">
          04 // LOCAL-FIRST AI
        </text>
        <rect x="288" y="282" width="252" height="98" rx="3" className={`fill-card ${strokeFor('ai')}`} strokeWidth={active === 'ai' ? 1.35 : 1} />
        <text x="304" y="306" className={titleFill('ai')} fontFamily="var(--font-mono)" fontSize="12" fontWeight="500">
          Civic AI &amp; Encrypted Edge
        </text>
        <text x="304" y="326" className={tagFill('ai')} fontFamily="var(--font-mono)" fontSize="10">
          Ollama · Uzbek STT · FTS5
        </text>
        <text x="304" y="346" className="fill-muted" fontFamily="var(--font-mono)" fontSize="10">
          AES-256-GCM SQLite WAL storage
        </text>
        <text x="304" y="364" className="fill-faint" fontFamily="var(--font-mono)" fontSize="9.75">
          thermal receipt · local/cloud RAG
        </text>
      </g>
    </svg>
  )
}

export function Hero() {
  const { t } = useI18n()
  const [layer, setLayer] = useState<LayerId>('backend')
  const activeMeta = LAYERS.find((l) => l.id === layer) ?? LAYERS[0]

  return (
    <section aria-labelledby="hero-title" className="relative overflow-x-clip pb-20 pt-28 sm:pb-28 sm:pt-36">
      <div className="hero-blueprint pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-x relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs xl:text-[0.8125rem]">
            <span className="inline-flex items-center gap-2 text-accent">
              <span className="size-1.5 shrink-0 bg-accent" aria-hidden />
              {t(ui.hero.eyebrow)}
            </span>
            <span className="hidden text-hairline-strong sm:inline lg:hidden xl:inline" aria-hidden>
              /
            </span>
            <span className="text-faint">@cto-mindset</span>
          </div>

          <h1 id="hero-title" className="type-display mt-5 text-ink">
            {site.name}
          </h1>

          <p className="mt-6 max-w-[48ch] text-[1.0625rem] leading-[1.72] text-muted text-pretty sm:text-[1.15rem]">
            {t(ui.hero.subtitle)}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-[4px] bg-ink px-6 py-2.5 text-sm font-medium text-obsidian transition-colors hover:bg-white"
            >
              {t(ui.hero.ctaPrimary)}
              <ArrowDownRight size={16} aria-hidden />
            </a>
            <a
              href="#contact"
              className="hairline inline-flex min-h-[46px] items-center gap-2 rounded-[4px] bg-card px-6 py-2.5 text-sm font-medium text-ink transition-colors hover:border-hairline-strong hover:bg-surface"
            >
              <Send size={15} className="text-muted" aria-hidden />
              {t(ui.hero.ctaSecondary)}
            </a>
          </div>

          <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-3.5 border-t border-hairline pt-6 sm:grid-cols-2">
            {site.strip.map((s, i) => (
              <li key={s} className="flex items-center gap-3 font-mono text-[0.8125rem] text-ink/90">
                <span className="tabular text-[11px] text-accent">{String(i + 1).padStart(2, '0')}</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 font-mono text-xs text-faint">
            {t(site.meta.years)} · {t(site.meta.languages)} · {t(site.meta.location)}
          </p>
        </div>

        <div className="surface-card min-w-0 overflow-hidden rounded-[4px] lg:col-span-6">
          <div className="flex items-center justify-between gap-3 border-b border-hairline bg-surface/70 px-4 py-2.5 font-mono text-[11px]">
            <span className="text-ink/90">IGRIS.UZ // SYSTEM ARCHITECTURE</span>
            <span className="hidden text-faint sm:inline">igris.uz</span>
          </div>

          <div className="diagram-grid p-3 sm:p-4">
            <EcosystemDiagram label={t(ui.hero.topologyLabel)} active={layer} onSelect={setLayer} />
          </div>

          <div className="border-t border-hairline bg-obsidian/70 px-4 py-3">
            <div role="tablist" aria-label="Architecture layers" className="flex flex-wrap gap-1.5">
              {LAYERS.map((l) => {
                const isActive = layer === l.id
                return (
                  <button
                    key={l.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setLayer(l.id)}
                    className={`rounded-[3px] px-2.5 py-1 font-mono text-[11px] transition-colors ${
                      isActive
                        ? 'bg-accent/15 text-accent ring-1 ring-inset ring-accent/40'
                        : 'text-faint hover:bg-surface hover:text-ink'
                    }`}
                  >
                    {t(l.label)}
                  </button>
                )
              })}
            </div>
            <p className="mt-2.5 min-h-[2.5rem] text-xs leading-5 text-muted">{t(activeMeta.note)}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
