export type ContactInput = {
  name: string
  contact: string
  projectType: string
  message: string
}

export type ContactErrors = Partial<Record<keyof ContactInput, 'required' | 'invalid' | 'tooLong'>>

export const MAX_MESSAGE = 2000
const COOLDOWN_KEY = 'igris.contact.cooldownUntil'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const HANDLE_RE = /^@?[A-Za-z0-9_]{5,32}$/

let fallbackUntil = 0

export function resetFallbackCooldown(): void {
  fallbackUntil = 0
}

export function validateContact(i: ContactInput): ContactErrors {
  const errors: ContactErrors = {}
  const name = i.name.trim()
  const contact = i.contact.trim()
  const message = i.message.trim()
  if (!name) errors.name = 'required'
  if (!contact) errors.contact = 'required'
  else if (!EMAIL_RE.test(contact) && !HANDLE_RE.test(contact)) errors.contact = 'invalid'
  if (!message) errors.message = 'required'
  else if (message.length > MAX_MESSAGE) errors.message = 'tooLong'
  return errors
}

function composeText(i: ContactInput): string {
  return [
    `Name: ${i.name.trim()}`,
    `Contact: ${i.contact.trim()}`,
    `Project: ${i.projectType}`,
    '',
    i.message.trim(),
  ].join('\n')
}

export function buildTelegramUrl(username: string, i: ContactInput): string {
  return `https://t.me/${username.replace(/^@/, '')}?text=${encodeURIComponent(composeText(i))}`
}

export function buildMailto(email: string, i: ContactInput): string {
  const subject = encodeURIComponent(`Portfolio inquiry: ${i.projectType}`)
  return `mailto:${email}?subject=${subject}&body=${encodeURIComponent(composeText(i))}`
}

export function cooldownRemaining(now: number = Date.now()): number {
  let until = fallbackUntil
  try {
    const raw = localStorage.getItem(COOLDOWN_KEY)
    if (raw !== null) {
      const parsed = Number(raw)
      if (Number.isFinite(parsed)) until = Math.max(until, parsed)
    }
  } catch {
    /* storage unavailable: fall back to in-memory timestamp */
  }
  if (!Number.isFinite(until) || until <= now) return 0
  return Math.ceil((until - now) / 1000)
}

export function startCooldown(now: number = Date.now(), seconds = 60): void {
  const until = now + seconds * 1000
  fallbackUntil = until
  try {
    localStorage.setItem(COOLDOWN_KEY, String(until))
  } catch {
    /* storage unavailable: in-memory fallbackUntil still enforces cooldown */
  }
}

export async function submitContact(
  endpoint: string | undefined,
  i: ContactInput,
  fetchImpl: typeof fetch = fetch,
): Promise<'sent' | 'fallback' | 'error'> {
  if (!endpoint) return 'fallback'
  try {
    const res = await fetchImpl(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: i.name.trim(),
        contact: i.contact.trim(),
        projectType: i.projectType,
        message: i.message.trim(),
      }),
    })
    return res.ok ? 'sent' : 'error'
  } catch {
    return 'error'
  }
}
