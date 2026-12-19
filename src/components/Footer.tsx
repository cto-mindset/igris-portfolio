import { ArrowUp } from 'lucide-react'
import { site } from '../config/site'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="border-t border-hairline">
      <div className="container-x flex flex-wrap items-center justify-between gap-4 py-8">
        <div className="flex items-center gap-3">
          <Logo size={18} />
          <p className="font-mono text-xs text-muted">{site.footer}</p>
        </div>
        <a
          href="#top"
          aria-label="Back to top"
          className="hairline inline-flex size-8 items-center justify-center rounded-[4px] bg-card text-muted transition-colors hover:border-hairline-strong hover:bg-surface hover:text-ink"
        >
          <ArrowUp size={14} aria-hidden />
        </a>
      </div>
    </footer>
  )
}
