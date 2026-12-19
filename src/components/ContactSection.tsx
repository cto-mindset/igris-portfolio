import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { ArrowUpRight, Briefcase, Check, Copy, GitBranch, Mail, Send, Users } from 'lucide-react'
import { site, projectTypes } from '../config/site'
import { ui } from '../config/copy'
import { useI18n } from '../lib/i18n'
import { useToast } from './toast'
import { useReveal } from '../lib/useReveal'
import {
  MAX_MESSAGE,
  buildMailto,
  buildTelegramUrl,
  cooldownRemaining,
  startCooldown,
  submitContact,
  validateContact,
  type ContactErrors,
  type ContactInput,
} from '../lib/contact'

type NoticeKey = 'sent' | 'opened' | 'failed'

type Notice = {
  kind: 'info' | 'ok' | 'error'
  msg: NoticeKey
  telegramUrl?: string
  mailtoUrl?: string
} | null

const fieldCls =
  'w-full min-h-[46px] rounded-[4px] border border-hairline bg-obsidian px-3.5 py-2.5 text-[0.9375rem] text-ink placeholder:text-faint transition-colors hover:border-hairline-strong focus-visible:border-accent focus-visible:ring-1 focus-visible:ring-accent focus-visible:outline-none aria-[invalid=true]:border-red-400/70'

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-mono text-xs text-muted">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-xs text-red-300">
          {error}
        </p>
      )}
    </div>
  )
}

function DirectLink({
  href,
  icon,
  label,
}: {
  href: string
  icon: ReactNode
  label: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group -mx-2 flex items-center justify-between gap-3 rounded-[3px] px-2 py-4 text-[0.9375rem] text-ink transition-colors hover:bg-card"
    >
      <span className="flex min-w-0 items-center gap-3">
        <span className="text-muted transition-colors group-hover:text-accent" aria-hidden>
          {icon}
        </span>
        <span className="truncate font-medium">{label}</span>
      </span>
      <ArrowUpRight
        size={15}
        className="shrink-0 text-faint transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
        aria-hidden
      />
    </a>
  )
}

export function ContactSection() {
  const { t } = useI18n()
  const toast = useToast()
  const { ref, visible } = useReveal<HTMLElement>()
  const [form, setForm] = useState<ContactInput>({
    name: '',
    contact: '',
    projectType: projectTypes[0].en,
    message: '',
  })
  const [errors, setErrors] = useState<ContactErrors>({})
  const [loading, setLoading] = useState(false)
  const [wait, setWait] = useState(() => cooldownRemaining())
  const [notice, setNotice] = useState<Notice>(null)
  const [copied, setCopied] = useState(false)
  const inFlight = useRef(false)
  const copyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => clearTimeout(copyTimer.current), [])

  const counting = wait > 0
  useEffect(() => {
    if (!counting) return
    const id = setInterval(() => setWait(cooldownRemaining()), 1000)
    return () => clearInterval(id)
  }, [counting])

  const set = (k: keyof ContactInput) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      clearTimeout(copyTimer.current)
      copyTimer.current = setTimeout(() => setCopied(false), 2000)
      toast.show(t(ui.contact.copied))
    } catch {
      toast.show(t(ui.contact.copyFailed))
    }
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (inFlight.current || cooldownRemaining() > 0) return
    const errs = validateContact(form)
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    inFlight.current = true
    setLoading(true)
    setNotice(null)
    const result = await submitContact(site.contactEndpoint, form)
    inFlight.current = false
    setLoading(false)

    const telegramUrl = buildTelegramUrl(site.telegramUsername, form)
    const mailtoUrl = buildMailto(site.email, form)

    if (result === 'error') {
      setNotice({ kind: 'error', msg: 'failed', telegramUrl, mailtoUrl })
      return
    }
    if (result === 'fallback') {
      window.open(telegramUrl, '_blank', 'noopener,noreferrer')
      setNotice({ kind: 'info', msg: 'opened', telegramUrl, mailtoUrl })
    } else {
      toast.show(t(ui.contact.sent))
      setNotice({ kind: 'ok', msg: 'sent' })
    }
    setForm((f) => ({ ...f, name: '', contact: '', message: '' }))
    startCooldown()
    setWait(cooldownRemaining())
  }

  const err = (k: keyof ContactInput) => (errors[k] ? t(ui.contact.errors[errors[k]!]) : undefined)
  const aria = (k: keyof ContactInput) => ({
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `cf-${k}-err` : undefined,
  })

  const sendLabel = loading
    ? t(ui.contact.sending)
    : wait > 0
      ? `${t(ui.contact.wait)} ${wait}s`
      : t(ui.contact.send)

  return (
    <section
      id="contact"
      ref={ref}
      aria-labelledby="contact-title"
      className={`container-x reveal py-20 sm:py-28 ${visible ? 'reveal-visible' : ''}`}
    >
      <div className="border-t border-hairline pt-16 sm:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-5">
            <p className="type-kicker" aria-hidden="true">
              04 / CONTACT
            </p>
            <h2 id="contact-title" className="type-section mt-2 text-ink">
              {t(ui.contact.title)}
            </h2>
            <p className="type-lead mt-4 text-muted">{t(ui.contact.lead)}</p>

            <div className="mt-10 divide-y divide-hairline border-y border-hairline">
              <div className="flex items-center justify-between gap-3 py-4">
                <a href={`mailto:${site.email}`} className="group flex min-w-0 items-center gap-3 text-ink">
                  <Mail size={16} className="shrink-0 text-accent" aria-hidden />
                  <span className="truncate font-mono text-[0.84rem]">{site.email}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label={t(ui.contact.copyEmail)}
                  className="hairline flex size-9 shrink-0 items-center justify-center rounded-[4px] bg-card text-muted transition-colors hover:border-hairline-strong hover:bg-surface hover:text-ink"
                >
                  {copied ? <Check size={14} className="text-live" aria-hidden /> : <Copy size={14} aria-hidden />}
                </button>
              </div>
              <DirectLink href={site.links.github} icon={<GitBranch size={16} />} label="GitHub" />
              <DirectLink href={site.links.upwork} icon={<Briefcase size={16} />} label="Upwork" />
              <DirectLink href={site.links.linkedin} icon={<Users size={16} />} label="LinkedIn" />
              <DirectLink
                href={`https://t.me/${site.telegramUsername}`}
                icon={<Send size={16} />}
                label={`@${site.telegramUsername}`}
              />
            </div>

            <div className="mt-7">
              <p className="font-mono text-[11px] tracking-[0.04em] text-faint">{t(ui.contact.profiles)}</p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs">
                {[
                  ['LeetCode', site.profiles.leetcode],
                  ['Stack Overflow', site.profiles.stackoverflow],
                  ['Dev.to', site.profiles.devto],
                  ['X', site.profiles.x],
                ].map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-muted transition-colors hover:text-accent"
                    >
                      {label}
                      <ArrowUpRight size={12} aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            noValidate
            className="surface-card min-w-0 space-y-5 rounded-[4px] p-7 sm:p-9 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="cf-name" label={t(ui.contact.name)} error={err('name')}>
                <input
                  id="cf-name"
                  name="name"
                  autoComplete="name"
                  placeholder="Dilshod"
                  value={form.name}
                  onChange={set('name')}
                  maxLength={120}
                  className={fieldCls}
                  {...aria('name')}
                />
              </Field>
              <Field id="cf-contact" label={t(ui.contact.contactField)} error={err('contact')}>
                <input
                  id="cf-contact"
                  name="contact"
                  autoComplete="email"
                  placeholder="you@domain.com / @handle"
                  value={form.contact}
                  onChange={set('contact')}
                  maxLength={120}
                  className={fieldCls}
                  {...aria('contact')}
                />
              </Field>
            </div>
            <Field id="cf-projectType" label={t(ui.contact.projectType)}>
              <select
                id="cf-projectType"
                name="projectType"
                value={form.projectType}
                onChange={set('projectType')}
                className={fieldCls}
              >
                {projectTypes.map((p) => (
                  <option key={p.en} value={p.en}>
                    {t(p)}
                  </option>
                ))}
              </select>
            </Field>
            <Field id="cf-message" label={t(ui.contact.message)} error={err('message')}>
              <textarea
                id="cf-message"
                name="message"
                rows={5}
                value={form.message}
                onChange={set('message')}
                className={`${fieldCls} resize-y`}
                {...aria('message')}
              />
              <p
                className="tabular mt-1.5 text-right font-mono text-xs text-faint"
                aria-label={`${form.message.trim().length} / ${MAX_MESSAGE} ${t(ui.contact.chars)}`}
              >
                {form.message.trim().length}/{MAX_MESSAGE}
              </p>
            </Field>

            {!site.contactEndpoint && !notice && (
              <p className="rounded-[4px] border border-hairline bg-obsidian px-3.5 py-2.5 text-xs leading-5 text-muted">
                {t(ui.contact.fallbackNotice)}
              </p>
            )}

            <div role="status" aria-live="polite">
              {notice && (
                <div
                  className={`rounded-[4px] border px-4 py-3 text-sm ${
                    notice.kind === 'error'
                      ? 'border-red-400/35 bg-red-400/5 text-red-200'
                      : 'border-live/35 bg-live/5 text-ink'
                  }`}
                >
                  <p>{t(ui.contact[notice.msg])}</p>
                  {(notice.telegramUrl || notice.mailtoUrl) && (
                    <p className="mt-2 flex gap-4 text-sm">
                      {notice.telegramUrl && (
                        <a
                          className="underline underline-offset-4"
                          href={notice.telegramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {t(ui.contact.viaTelegram)}
                        </a>
                      )}
                      {notice.mailtoUrl && (
                        <a className="underline underline-offset-4" href={notice.mailtoUrl}>
                          {t(ui.contact.viaEmail)}
                        </a>
                      )}
                    </p>
                  )}
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading || wait > 0}
              className="tabular inline-flex min-h-[46px] items-center gap-2 rounded-[4px] bg-ink px-6 py-2.5 text-sm font-medium text-obsidian transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send size={14} aria-hidden />
              {sendLabel}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
