import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  buildMailto,
  buildTelegramUrl,
  cooldownRemaining,
  resetFallbackCooldown,
  startCooldown,
  submitContact,
  validateContact,
  type ContactInput,
} from './contact'

const ok: ContactInput = {
  name: 'Ada',
  contact: 'ada@example.com',
  projectType: 'Backend',
  message: 'Hello there',
}

describe('validateContact', () => {
  it('flags whitespace-only fields as required', () => {
    const e = validateContact({ name: '  ', contact: ' ', projectType: 'x', message: '\n ' })
    expect(e).toEqual({ name: 'required', contact: 'required', message: 'required' })
  })
  it('accepts email and @handle, rejects junk', () => {
    expect(validateContact(ok)).toEqual({})
    expect(validateContact({ ...ok, contact: '@cto_mindset' })).toEqual({})
    expect(validateContact({ ...ok, contact: 'hi' }).contact).toBe('invalid')
  })
  it('flags a 2001-char message as tooLong', () => {
    expect(validateContact({ ...ok, message: 'a'.repeat(2001) }).message).toBe('tooLong')
    expect(validateContact({ ...ok, message: 'a'.repeat(2000) }).message).toBeUndefined()
  })
})

describe('link builders', () => {
  it('encodes the Telegram text', () => {
    const url = buildTelegramUrl('cto_mindset', { ...ok, message: 'a&b c' })
    expect(url.startsWith('https://t.me/cto_mindset?text=')).toBe(true)
    expect(url).toContain(encodeURIComponent('a&b c'))
  })
  it('builds a mailto with subject and body', () => {
    const url = buildMailto('x@y.z', ok)
    expect(url.startsWith('mailto:x@y.z?subject=')).toBe(true)
    expect(url).toContain('body=')
  })
})

describe('cooldown', () => {
  afterEach(() => {
    resetFallbackCooldown()
    vi.restoreAllMocks()
  })
  it('is 0 with no storage, 60 after start', () => {
    expect(cooldownRemaining(1000)).toBe(0)
    startCooldown(1000)
    expect(cooldownRemaining(1000)).toBe(60)
    expect(cooldownRemaining(1000 + 61_000)).toBe(0)
  })
  it('keeps in-memory cooldown when storage throws', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('x')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('x')
    })
    expect(cooldownRemaining(1000)).toBe(0)
    startCooldown(1000)
    expect(cooldownRemaining(1000)).toBe(60)
  })
})

describe('submitContact', () => {
  it('posts JSON and returns sent on 200', async () => {
    const f = vi.fn().mockResolvedValue({ ok: true })
    expect(await submitContact('https://api.test/c', ok, f)).toBe('sent')
    const [url, init] = f.mock.calls[0]
    expect(url).toBe('https://api.test/c')
    expect(init.method).toBe('POST')
    expect(init.headers['Content-Type']).toBe('application/json')
    expect(JSON.parse(init.body)).toEqual(ok)
  })
  it('returns error on 500 and on rejected fetch', async () => {
    expect(await submitContact('https://a', ok, vi.fn().mockResolvedValue({ ok: false }))).toBe('error')
    expect(await submitContact('https://a', ok, vi.fn().mockRejectedValue(new Error('net')))).toBe('error')
  })
  it('returns fallback with no endpoint', async () => {
    const f = vi.fn()
    expect(await submitContact(undefined, ok, f)).toBe('fallback')
    expect(f).not.toHaveBeenCalled()
  })
})
