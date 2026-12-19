import { useEffect, useId, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { useI18n } from '../lib/i18n'
import { ui } from '../config/copy'

type Props = {
  open: boolean
  onClose: () => void
  title: string
  subtitle?: string
  children: ReactNode
}

/** Accessible modal on the native <dialog>: focus trap, Esc, inert page, focus restore. */
export function Modal({ open, onClose, title, subtitle, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const openRef = useRef(open)
  const titleId = useId()
  const { t } = useI18n()

  useEffect(() => {
    openRef.current = open
    const dlg = ref.current
    if (!dlg) return
    if (open) {
      if (!dlg.open) dlg.showModal()
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = ''
      }
    }
    if (dlg.open) dlg.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={() => {
        if (openRef.current) onClose()
      }}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
      className="m-auto max-h-[min(92vh,60rem)] w-[min(100vw-1.5rem,54rem)] overflow-hidden rounded-[4px] border border-hairline-strong bg-card p-0"
    >
      {open && (
        <div className="flex max-h-[min(92vh,60rem)] flex-col">
          <header className="flex items-start justify-between gap-4 border-b border-hairline bg-surface/60 px-5 py-4 sm:px-7">
            <div className="min-w-0">
              <h2 id={titleId} className="type-card-title text-xl text-ink">
                {title}
              </h2>
              {subtitle && <p className="label-mono mt-1 truncate text-accent">{subtitle}</p>}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t(ui.projects.close)}
              className="-mr-2 shrink-0 rounded-[4px] p-2 text-muted transition-colors hover:bg-hover hover:text-ink"
            >
              <X size={18} aria-hidden />
            </button>
          </header>
          <div
            tabIndex={0}
            role="region"
            aria-label={title}
            className="overflow-y-auto px-5 py-6 focus-visible:outline-offset-[-2px] sm:px-7"
          >
            {children}
          </div>
        </div>
      )}
    </dialog>
  )
}
