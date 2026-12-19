import { experience, learning, site, stack } from '../config/site'
import { ui } from '../config/copy'
import { useI18n } from '../lib/i18n'
import { useReveal } from '../lib/useReveal'

export function StackAndMentor() {
  const { t } = useI18n()
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section
      id="stack"
      ref={ref}
      aria-labelledby="stack-title"
      className={`container-x reveal py-20 sm:py-28 ${visible ? 'reveal-visible' : ''}`}
    >
      <div className="border-t border-hairline pt-16 sm:pt-20">
        <p className="type-kicker" aria-hidden="true">
          03 / TECHNICAL CAPABILITIES
        </p>
        <h2 id="stack-title" className="type-section mt-2 text-ink">
          {t(ui.stack.title)}
        </h2>
        <p className="type-lead mt-3 text-muted">{t(ui.stack.lead)}</p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-px border-y border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
        {stack.map((g, i) => (
          <div key={g.items[0]} className="flex min-w-0 flex-col bg-obsidian py-7 sm:p-7 lg:first:pl-0 lg:last:pr-0">
            <span className="tabular font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="type-card-title mt-2.5 text-lg text-ink">{t(g.title)}</h3>
            <p className="mt-2.5 text-sm leading-[1.65] text-muted text-pretty">{t(g.focus)}</p>
            <ul className="mt-5 space-y-2 border-t border-hairline pt-4 font-mono text-[0.8125rem] text-ink/90">
              {g.items.map((it) => (
                <li key={it} className="flex items-center gap-2.5">
                  <span className="size-1 shrink-0 bg-accent/80" aria-hidden />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 border-b border-hairline py-6 md:grid-cols-12 md:items-baseline md:gap-8">
        <div className="md:col-span-8">
          <p className="font-mono text-[11px] tracking-[0.04em] text-faint">{t(ui.stack.focus)}</p>
          <p className="mt-2 font-mono text-xs leading-6 text-ink/90 sm:text-[0.8125rem]">
            {t(learning).join(' · ')}
          </p>
        </div>
        <div className="md:col-span-4 md:text-right">
          <p className="font-mono text-[11px] tracking-[0.04em] text-faint">{t(ui.stack.languages)}</p>
          <p className="mt-2 font-mono text-xs text-ink/90 sm:text-[0.8125rem]">{t(site.meta.languages)}</p>
        </div>
      </div>

      <div className="mt-20">
        <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink">
          {t(ui.stack.experience)}
        </h3>
        <ul className="mt-6 divide-y divide-hairline border-y border-hairline">
          {experience.map((e) => (
            <li key={e.org} className="grid grid-cols-1 items-baseline gap-2.5 py-7 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-3">
                <div className="flex items-center gap-3">
                  <span className="size-1.5 shrink-0 bg-accent" aria-hidden />
                  <p className="font-display text-lg font-semibold leading-snug tracking-[-0.015em] text-ink">
                    {e.org}
                  </p>
                </div>
                <p className="tabular mt-1 pl-[1.125rem] font-mono text-[11.5px] text-faint">{t(e.period)}</p>
              </div>
              <p className="font-mono text-xs text-accent/90 sm:text-[0.8125rem] md:col-span-4">{t(e.role)}</p>
              <p className="text-[0.96875rem] leading-[1.68] text-muted text-pretty md:col-span-5">{t(e.detail)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
