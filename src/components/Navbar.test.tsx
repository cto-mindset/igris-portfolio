import { afterEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Navbar } from './Navbar'
import { site } from '../config/site'
import { renderApp } from '../test/utils'

describe('Navbar', () => {
  afterEach(() => {
    site.statusUrl = undefined
    vi.unstubAllGlobals()
  })

  it('renders the four anchor links', () => {
    renderApp(<Navbar />)
    const nav = screen.getByRole('navigation', { name: 'Primary' })
    for (const [label, href] of [
      ['Projects', '#projects'],
      ['Notes', '#notes'],
      ['Stack', '#stack'],
      ['Contact', '#contact'],
    ]) {
      expect(within(nav).getAllByRole('link', { name: label })[0]).toHaveAttribute('href', href)
    }
  })

  it('switches language and persists it', async () => {
    renderApp(<Navbar />)
    await userEvent.click(screen.getByRole('button', { name: 'UZ' }))
    expect(screen.getByRole('button', { name: 'UZ' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getAllByRole('link', { name: 'Loyihalar' }).length).toBeGreaterThan(0)
    expect(localStorage.getItem('igris.lang')).toBe('uz')
  })

  it('opens the status popover with the four systems and closes on Escape', async () => {
    renderApp(<Navbar />)
    const pill = screen.getByRole('button', { name: /All Systems Operational/ })
    expect(pill).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(pill)
    expect(pill).toHaveAttribute('aria-expanded', 'true')
    for (const host of ['igris.uz', 'algojava.igris.uz', 'up4ever.me', 'Ubuntu Homelab Node']) {
      expect(screen.getByText(host, { selector: 'li *' })).toBeInTheDocument()
    }
    await userEvent.keyboard('{Escape}')
    expect(pill).toHaveAttribute('aria-expanded', 'false')
  })

  it('updates status items when site.statusUrl returns valid JSON', async () => {
    site.statusUrl = 'https://status.igris.uz/health.json'
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          summary: { en: 'Degraded Performance', uz: 'Sekinlashuv' },
          items: [{ host: 'custom.igris.uz', state: { en: 'Degraded', uz: 'Sekin' }, kind: 'edge' }],
        }),
      }),
    )
    renderApp(<Navbar />)
    const pill = await screen.findByRole('button', { name: /Degraded Performance/ })
    await userEvent.click(pill)
    expect(screen.getByText('custom.igris.uz')).toBeInTheDocument()
  })

  it('keeps static fallback when site.statusUrl fails', async () => {
    site.statusUrl = 'https://status.igris.uz/health.json'
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('network')))
    renderApp(<Navbar />)
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /All Systems Operational/ })).toBeInTheDocument()
    })
  })
})
