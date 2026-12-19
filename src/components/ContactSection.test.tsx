import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ContactSection } from './ContactSection'
import { site } from '../config/site'
import { renderApp } from '../test/utils'

async function fill(over: Partial<Record<'name' | 'contact' | 'message', string>> = {}) {
  await userEvent.type(screen.getByLabelText('Name'), over.name ?? 'Ada')
  await userEvent.type(screen.getByLabelText('Email or @Telegram'), over.contact ?? 'ada@example.com')
  await userEvent.type(screen.getByLabelText('Message'), over.message ?? 'Need a backend')
}

describe('ContactSection', () => {
  beforeEach(() => {
    site.contactEndpoint = undefined
  })
  afterEach(() => {
    site.contactEndpoint = undefined
  })

  it('shows required errors for an empty submit and sends nothing', async () => {
    const open = vi.spyOn(window, 'open').mockReturnValue(null)
    renderApp(<ContactSection />)
    await userEvent.click(screen.getByRole('button', { name: 'Send message' }))
    expect(screen.getAllByText('This field is required.')).toHaveLength(3)
    expect(open).not.toHaveBeenCalled()
  })

  it('rejects an invalid contact value', async () => {
    renderApp(<ContactSection />)
    await fill({ contact: 'hi' })
    await userEvent.click(screen.getByRole('button', { name: 'Send message' }))
    expect(screen.getByText(/valid email or a @username/)).toBeInTheDocument()
  })

  it('without an endpoint opens Telegram prefilled and starts the cooldown', async () => {
    const open = vi.spyOn(window, 'open').mockReturnValue(null)
    renderApp(<ContactSection />)
    expect(screen.getByText(/not connected yet/)).toBeInTheDocument()
    await fill()
    await userEvent.click(screen.getByRole('button', { name: 'Send message' }))
    await waitFor(() => expect(open).toHaveBeenCalledTimes(1))
    expect(String(open.mock.calls[0][0])).toContain('https://t.me/cto_mindset?text=')
    expect(screen.getByText(/Telegram opened with your message/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Telegram' })).toHaveAttribute(
      'href',
      expect.stringContaining('https://t.me/cto_mindset?text='),
    )
    expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute(
      'href',
      expect.stringContaining('mailto:fullstack.dev.uz@gmail.com'),
    )
    expect(await screen.findByRole('button', { name: /Send again in/ })).toBeDisabled()
  })

  it('on a failing endpoint shows fallback links and does not start the cooldown', async () => {
    site.contactEndpoint = 'https://api.test/contact'
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }))
    renderApp(<ContactSection />)
    await fill()
    await userEvent.click(screen.getByRole('button', { name: 'Send message' }))
    expect(await screen.findByText(/Could not send your message/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Send message' })).toBeEnabled()
    expect(localStorage.getItem('igris.contact.cooldownUntil')).toBeNull()
    vi.unstubAllGlobals()
  })

  it('ignores a second click while a request is in flight', async () => {
    site.contactEndpoint = 'https://api.test/contact'
    let resolve!: (v: { ok: boolean }) => void
    const f = vi.fn().mockReturnValue(new Promise((r) => (resolve = r)))
    vi.stubGlobal('fetch', f)
    renderApp(<ContactSection />)
    await fill()
    const btn = screen.getByRole('button', { name: 'Send message' })
    await userEvent.click(btn)
    await userEvent.click(screen.getByRole('button', { name: /Sending/ }))
    expect(f).toHaveBeenCalledTimes(1)
    resolve({ ok: true })
    expect((await screen.findAllByText(/Message sent/)).length).toBeGreaterThan(0)
    vi.unstubAllGlobals()
  })

  it('disables submit on mount when a cooldown is still active', () => {
    localStorage.setItem('igris.contact.cooldownUntil', String(Date.now() + 30_000))
    renderApp(<ContactSection />)
    expect(screen.getByRole('button', { name: /Send again in/ })).toBeDisabled()
  })

  it('copies the email and confirms with a toast', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    renderApp(<ContactSection />)
    await userEvent.click(screen.getByRole('button', { name: /Copy email/ }))
    expect(writeText).toHaveBeenCalledWith('fullstack.dev.uz@gmail.com')
    expect(await screen.findByText('Email copied to clipboard')).toBeInTheDocument()
  })

  it('links to the profiles from the brief', () => {
    renderApp(<ContactSection />)
    expect(screen.getByRole('link', { name: /GitHub/ })).toHaveAttribute('href', 'https://github.com/cto-mindset/')
    expect(screen.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute('href', 'https://www.linkedin.com/in/cto-mindset')
    expect(screen.getByRole('link', { name: /Upwork/ })).toHaveAttribute('href', site.links.upwork)
    expect(screen.getByRole('link', { name: /@cto_mindset/ })).toHaveAttribute('href', 'https://t.me/cto_mindset')
    expect(screen.getByRole('link', { name: /LeetCode/ })).toHaveAttribute('href', 'https://leetcode.com/DevNucleus')
    expect(screen.getByRole('link', { name: /Stack Overflow/ })).toHaveAttribute(
      'href',
      'https://stackoverflow.com/users/27341130/dilshod-fayzullayev',
    )
    expect(screen.getByRole('link', { name: /Dev\.to/ })).toHaveAttribute('href', 'https://dev.to/zynex')
    expect(screen.getByRole('link', { name: /^X$/ })).toHaveAttribute('href', 'https://twitter.com/brogrammer_dev')
  })
})
