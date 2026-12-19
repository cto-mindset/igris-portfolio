import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { ArchitectureModal } from './ArchitectureModal'
import { Diagram } from './diagrams/Diagram'
import { projects } from '../data/projects'
import type { Category, ProjectStatus, Project } from '../data/types'
import { filterProjects } from '../lib/filter'
import { ui } from '../config/copy'
import { useI18n } from '../lib/i18n'
import { useReveal } from '../lib/useReveal'

const filterKeys = ['all', 'backend', 'desktop', 'ai'] as const

const statusDot: Record<ProjectStatus, string> = {
  production: 'bg-live',
  active: 'bg-warn',
  shipped: 'bg-muted',
}

function StatusTag({ status }: { status: ProjectStatus }) {
  const { t } = useI18n()
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[11.5px] text-muted">
      <span className={`size-1.5 rounded-full ${statusDot[status]}`} aria-hidden />
      {t(ui.projects.status[status])}
    </span>
  )
}

function InspectButton({ name, onClick }: { name: string; onClick: () => void }) {
  const { t } = useI18n()
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${t(ui.projects.inspect)}: ${name}`}
      className="group/btn inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-[4px] border border-hairline-strong bg-obsidian px-3.5 py-2 font-mono text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-obsidian"
    >
      {t(ui.projects.inspect)}
      <ArrowUpRight
        size={14}
        className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
        aria-hidden
      />
    </button>
  )
}

function LiveLink({ project }: { project: Project }) {
  if (!project.links.live || !project.host) return null
  return (
    <a
      href={project.links.live}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 font-mono text-xs text-accent transition-opacity hover:opacity-80"
    >
      {project.host}
      <ArrowUpRight size={12} aria-hidden />
    </a>
  )
}

function FeaturedProject({
  project,
  index,
  onInspect,
}: {
  project: Project
  index: number
  onInspect: () => void
}) {
  const { t } = useI18n()
  const decisions = [t(project.architecture.security)[0], t(project.architecture.performance)[0]].filter(Boolean)

  return (
    <article className="surface-card overflow-hidden rounded-[4px]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="flex flex-col justify-between border-b border-hairline p-6 sm:p-9 lg:col-span-5 lg:border-b-0 lg:border-r">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="tabular font-mono text-xs text-accent">{String(index + 1).padStart(2, '0')}</span>
              <StatusTag status={project.status} />
            </div>

            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h3 className="type-card-title text-2xl text-ink sm:text-[1.85rem]">{project.name}</h3>
              <LiveLink project={project} />
            </div>
            <p className="mt-1.5 font-mono text-xs text-faint">
              <span className="text-muted">{t(ui.projects.role)}: </span>
              {t(project.role)}
            </p>

            <dl className="mt-6 space-y-4">
              <div>
                <dt className="font-mono text-[11px] text-faint">{t(ui.projects.problem)}</dt>
                <dd className="type-body mt-1 text-muted">{t(project.summary.problem)}</dd>
              </div>
              <div className="border-l-2 border-accent/65 pl-4">
                <dt className="font-mono text-[11px] text-accent">{t(ui.projects.solution)}</dt>
                <dd className="type-body mt-1 text-ink">{t(project.summary.solution)}</dd>
              </div>
            </dl>

            {decisions.length > 0 && (
              <div className="mt-6 border-t border-hairline pt-4">
                <p className="font-mono text-[11px] text-faint">{t(ui.projects.decisions)}</p>
                <ul className="mt-2.5 space-y-1.5 text-[0.875rem] leading-6 text-muted">
                  {decisions.map((d) => (
                    <li key={d} className="flex gap-2.5">
                      <span className="mt-2.5 size-1 shrink-0 bg-accent" aria-hidden />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <footer className="mt-7 flex flex-col items-start gap-4 border-t border-hairline pt-5">
            <ul className="flex flex-wrap gap-x-3.5 gap-y-1 font-mono text-xs text-faint">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <InspectButton name={project.name} onClick={onInspect} />
          </footer>
        </div>

        <div className="diagram-grid flex flex-col justify-between p-5 sm:p-8 lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-faint">
            <span>FIG {String(index + 1).padStart(2, '0')} // {project.host?.toUpperCase() ?? project.id.toUpperCase()}</span>
            <span className="text-muted">{project.tags.slice(0, 3).join(' · ')}</span>
          </div>
          <div className="my-auto">
            <Diagram id={project.architecture.diagram} label={project.name} decorative />
          </div>
        </div>
      </div>
    </article>
  )
}

function SecondaryProject({
  project,
  index,
  onInspect,
}: {
  project: Project
  index: number
  onInspect: () => void
}) {
  const { t } = useI18n()
  const decisions = [t(project.architecture.security)[0], t(project.architecture.performance)[0]].filter(Boolean)

  return (
    <article className="flex flex-col justify-between bg-card p-6 transition-colors hover:bg-surface/45 sm:p-9">
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="tabular font-mono text-xs text-accent">{String(index + 1).padStart(2, '0')}</span>
          <StatusTag status={project.status} />
        </div>

        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 className="type-card-title text-xl text-ink sm:text-[1.45rem]">{project.name}</h3>
          <LiveLink project={project} />
        </div>
        <p className="mt-1.5 font-mono text-xs text-faint">
          <span className="text-muted">{t(ui.projects.role)}: </span>
          {t(project.role)}
        </p>

        <div aria-hidden="true" className="diagram-grid hairline my-6 rounded-[4px] p-3 sm:p-4">
          <p className="mb-2 font-mono text-[10px] text-faint">FIG {String(index + 1).padStart(2, '0')} // SYSTEM</p>
          <Diagram id={project.architecture.diagram} label={project.name} decorative />
        </div>

        <dl className="space-y-4">
          <div>
            <dt className="font-mono text-[11px] text-faint">{t(ui.projects.problem)}</dt>
            <dd className="type-body mt-1 text-muted">{t(project.summary.problem)}</dd>
          </div>
          <div className="border-l-2 border-accent/60 pl-4">
            <dt className="font-mono text-[11px] text-accent">{t(ui.projects.solution)}</dt>
            <dd className="type-body mt-1 text-ink/95">{t(project.summary.solution)}</dd>
          </div>
        </dl>

        {decisions.length > 0 && (
          <ul className="mt-5 space-y-1.5 border-t border-hairline pt-4 text-[0.875rem] leading-6 text-muted">
            {decisions.map((d) => (
              <li key={d} className="flex gap-2.5">
                <span className="mt-2.5 size-1 shrink-0 bg-accent" aria-hidden />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <footer className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-5">
        <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-faint">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <InspectButton name={project.name} onClick={onInspect} />
      </footer>
    </article>
  )
}

function CompactProjectRow({
  project,
  index,
  onInspect,
}: {
  project: Project
  index: number
  onInspect: () => void
}) {
  const { t } = useI18n()
  const keyDecision = t(project.architecture.security)[0]

  return (
    <article className="grid grid-cols-1 items-start gap-6 -mx-3 rounded-[4px] px-3 py-8 transition-colors hover:bg-card/80 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-4">
        <div className="flex items-center gap-4">
          <span className="tabular font-mono text-xs text-accent">{String(index + 1).padStart(2, '0')}</span>
          <StatusTag status={project.status} />
        </div>
        <h3 className="type-card-title mt-3 text-xl text-ink sm:text-[1.4rem]">{project.name}</h3>
        <p className="mt-1 font-mono text-xs text-muted">{t(project.role)}</p>
        <ul className="mt-3.5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-faint">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>

      <div className="space-y-3 lg:col-span-6">
        <p className="type-body text-muted">
          <span className="font-mono text-[11px] text-faint">{t(ui.projects.problem)} — </span>
          {t(project.summary.problem)}
        </p>
        <p className="type-body text-ink/95">
          <span className="font-mono text-[11px] text-accent">{t(ui.projects.solution)} — </span>
          {t(project.summary.solution)}
        </p>
        {keyDecision && <p className="font-mono text-xs leading-5 text-faint">{keyDecision}</p>}
      </div>

      <div className="lg:col-span-2 lg:flex lg:justify-end">
        <InspectButton name={project.name} onClick={onInspect} />
      </div>
    </article>
  )
}

export function ProjectsSection() {
  const { t } = useI18n()
  const [cat, setCat] = useState<Category | 'all'>('all')
  const [open, setOpen] = useState<Project | null>(null)
  const { ref, visible } = useReveal<HTMLElement>()
  const shown = filterProjects(projects, cat)

  return (
    <section
      id="projects"
      ref={ref}
      aria-labelledby="projects-title"
      className={`container-x reveal py-20 sm:py-28 ${visible ? 'reveal-visible' : ''}`}
    >
      <div className="border-t border-hairline pt-16 sm:pt-20">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="type-kicker" aria-hidden="true">
              01 / SELECTED WORK
            </p>
            <h2 id="projects-title" className="type-section mt-2 text-ink">
              {t(ui.projects.title)}
            </h2>
            <p className="type-lead mt-3 text-muted">{t(ui.projects.lead)}</p>
          </div>

          <div
            role="group"
            aria-label={t(ui.projects.title)}
            className="hairline inline-flex shrink-0 flex-wrap gap-1 self-start rounded-[4px] bg-card p-1"
          >
            {filterKeys.map((k) => {
              const count = filterProjects(projects, k).length
              const active = cat === k
              return (
                <button
                  key={k}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCat(k)}
                  className={`inline-flex min-h-[36px] items-center gap-2 whitespace-nowrap rounded-[3px] px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                    active ? 'bg-ink text-obsidian' : 'text-muted hover:bg-surface hover:text-ink'
                  }`}
                >
                  {t(ui.projects.filters[k])}
                  <span
                    className={`tabular font-mono text-[11px] ${active ? 'text-obsidian/70' : 'text-faint'}`}
                    aria-hidden
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {cat === 'all' && shown.length >= 5 ? (
        <div className="mt-12 space-y-8">
          <FeaturedProject project={shown[0]} index={0} onInspect={() => setOpen(shown[0])} />

          <div className="hairline grid grid-cols-1 gap-px overflow-hidden rounded-[4px] bg-hairline lg:grid-cols-2">
            {shown.slice(1, 3).map((p, i) => (
              <SecondaryProject key={p.id} project={p} index={i + 1} onInspect={() => setOpen(p)} />
            ))}
          </div>

          <div className="divide-y divide-hairline border-y border-hairline">
            {shown.slice(3).map((p, i) => (
              <CompactProjectRow key={p.id} project={p} index={i + 3} onInspect={() => setOpen(p)} />
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-12">
          {shown.length === 1 ? (
            <FeaturedProject project={shown[0]} index={0} onInspect={() => setOpen(shown[0])} />
          ) : (
            <div className="hairline grid grid-cols-1 gap-px overflow-hidden rounded-[4px] bg-hairline lg:grid-cols-2">
              {shown.map((p, i) => (
                <SecondaryProject key={p.id} project={p} index={i} onInspect={() => setOpen(p)} />
              ))}
            </div>
          )}
          {shown.length === 0 && <p className="text-muted">{t(ui.projects.empty)}</p>}
        </div>
      )}

      <ArchitectureModal project={open} onClose={() => setOpen(null)} />
    </section>
  )
}
