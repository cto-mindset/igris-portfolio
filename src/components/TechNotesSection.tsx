import { useState } from 'react'
import { ArrowUpRight, Clock } from 'lucide-react'
import { NoteReaderModal } from './NoteReaderModal'
import { notes } from '../data/notes'
import type { Note } from '../data/types'
import { ui } from '../config/copy'
import { useI18n } from '../lib/i18n'
import { useReveal } from '../lib/useReveal'

function excerpt(markdown: string): string {
  const lines = markdown.split('\n').map((l) => l.trim())
  const para = lines.find((l) => l.length > 0 && !l.startsWith('#') && !l.startsWith('```') && !l.startsWith('-'))
  return para ?? ''
}

export function TechNotesSection() {
  const { t } = useI18n()
  const [open, setOpen] = useState<Note | null>(null)
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section
      id="notes"
      ref={ref}
      aria-labelledby="notes-title"
      className={`container-x reveal py-20 sm:py-28 ${visible ? 'reveal-visible' : ''}`}
    >
      <div className="border-t border-hairline pt-16 sm:pt-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <p className="type-kicker" aria-hidden="true">
              02 / ENGINEERING JOURNAL
            </p>
            <h2 id="notes-title" className="type-section mt-2 text-ink">
              {t(ui.notes.title)}
            </h2>
            <p className="type-lead mt-4 text-muted">{t(ui.notes.lead)}</p>
            <p className="tabular mt-6 font-mono text-xs text-faint">
              {String(notes.length).padStart(2, '0')} {t(ui.notes.entries)}
            </p>
          </div>

          <ul className="divide-y divide-hairline border-y border-hairline lg:col-span-8">
            {notes.map((n, idx) => (
              <li key={n.id}>
                <button
                  type="button"
                  onClick={() => setOpen(n)}
                  aria-label={`${t(n.title)}, ${n.minutes} ${t(ui.notes.min)}`}
                  className="group -mx-4 w-[calc(100%+2rem)] rounded-[4px] border-l-2 border-transparent px-4 py-8 text-left transition-all hover:border-l-accent hover:bg-card"
                >
                  <div className="tabular flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs">
                    <span className="text-accent">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="inline-flex items-center gap-1.5 text-faint">
                      <Clock size={12} aria-hidden />
                      {n.minutes} {t(ui.notes.min)}
                    </span>
                    <span className="text-hairline-strong" aria-hidden>
                      /
                    </span>
                    <span className="text-muted">{n.tags.join(' / ')}</span>
                  </div>

                  <h3 className="type-card-title mt-3.5 text-xl text-ink transition-colors group-hover:text-white sm:text-[1.45rem]">
                    {t(n.title)}
                  </h3>

                  <p className="mt-3 max-w-[62ch] text-[0.96875rem] leading-[1.72] text-muted text-pretty">
                    {excerpt(t(n.body))}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-ink transition-colors group-hover:text-accent">
                    {t(ui.notes.read)}
                    <ArrowUpRight
                      size={14}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden
                    />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <NoteReaderModal note={open} onClose={() => setOpen(null)} />
    </section>
  )
}
