import { ArrowUpRight, GitBranch, ShieldCheck, Zap } from 'lucide-react'
import { Modal } from './Modal'
import { Diagram } from './diagrams/Diagram'
import { ui } from '../config/copy'
import { useI18n } from '../lib/i18n'
import type { Project, ProjectStatus } from '../data/types'

const statusDot: Record<ProjectStatus, string> = {
  production: 'bg-live',
  active: 'bg-warn',
  shipped: 'bg-muted',
}

export function ArchitectureModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const { t } = useI18n()
  const a = project?.architecture

  return (
    <Modal open={project !== null} onClose={onClose} title={project?.name ?? ''} subtitle={project?.host}>
      {project && a && (
        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="hairline inline-flex items-center gap-2 rounded-[3px] bg-obsidian px-2.5 py-1 font-mono text-xs text-ink">
                <span className={`size-1.5 rounded-full ${statusDot[project.status]}`} aria-hidden />
                {t(ui.projects.status[project.status])}
              </span>
              <span className="font-mono text-xs text-muted">{t(project.role)}</span>
            </div>
            <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-faint">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>

          <div className="diagram-grid hairline rounded-[4px] p-3 sm:p-5">
            <Diagram id={a.diagram} label={`${project.name}: ${t(ui.projects.flow)}`} />
          </div>

          <section>
            <h3 className="mb-4 font-display text-sm font-semibold tracking-[-0.015em] text-ink">
              {t(ui.projects.flow)}
            </h3>
            <ol className="divide-y divide-hairline border-y border-hairline">
              {t(a.flow).map((step, i) => (
                <li key={step} className="type-body flex items-baseline gap-4 py-3 text-muted">
                  <span className="tabular shrink-0 font-mono text-xs text-accent">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <div className="grid gap-4 sm:grid-cols-2">
            <section className="surface-card rounded-[4px] bg-obsidian p-5">
              <h3 className="mb-3 flex items-center gap-2 font-display text-sm font-semibold tracking-[-0.015em] text-ink">
                <ShieldCheck size={16} className="text-accent" aria-hidden />
                {t(ui.projects.security)}
              </h3>
              <ul className="space-y-2.5 text-muted">
                {t(a.security).map((line) => (
                  <li key={line} className="type-body flex gap-2.5">
                    <span className="mt-2.5 size-1 shrink-0 rounded-full bg-accent" aria-hidden />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="surface-card rounded-[4px] bg-obsidian p-5">
              <h3 className="mb-3 flex items-center gap-2 font-display text-sm font-semibold tracking-[-0.015em] text-ink">
                <Zap size={16} className="text-muted" aria-hidden />
                {t(ui.projects.performance)}
              </h3>
              <ul className="space-y-2.5 text-muted">
                {t(a.performance).map((line) => (
                  <li key={line} className="type-body flex gap-2.5">
                    <span className="mt-2.5 size-1 shrink-0 rounded-full bg-muted" aria-hidden />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {(project.links.live || project.links.repo) && (
            <div className="flex flex-wrap gap-3 border-t border-hairline pt-6">
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-[4px] bg-ink px-4 py-2 text-sm font-medium text-obsidian transition-colors hover:bg-white"
                >
                  {t(ui.projects.live)}
                  <ArrowUpRight size={15} aria-hidden />
                </a>
              )}
              {project.links.repo && (
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hairline inline-flex min-h-[42px] items-center gap-2 rounded-[4px] bg-obsidian px-4 py-2 text-sm text-ink transition-colors hover:border-hairline-strong hover:bg-surface"
                >
                  <GitBranch size={15} className="text-muted" aria-hidden />
                  {t(ui.projects.repo)}
                </a>
              )}
            </div>
          )}
        </div>
      )}
    </Modal>
  )
}
