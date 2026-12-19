import { describe, expect, it } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ProjectsSection } from './ProjectsSection'
import { renderApp } from '../test/utils'

describe('ProjectsSection', () => {
  it('shows all seven projects initially', () => {
    renderApp(<ProjectsSection />)
    expect(screen.getAllByRole('article')).toHaveLength(7)
  })

  it('filters to Desktop & Rust: AlgoJava and Flow Studio without Zynex ID', async () => {
    renderApp(<ProjectsSection />)
    await userEvent.click(screen.getByRole('button', { name: 'Desktop & Rust' }))
    const names = screen.getAllByRole('article').map((a) => within(a).getByRole('heading').textContent)
    expect(names).toContain('AlgoJava & AlgoJS')
    expect(names).toContain('Flow Studio')
    expect(names).not.toContain('Zynex ID')
    expect(screen.getByRole('button', { name: 'Desktop & Rust' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('opens the architecture modal for Up4Ever with diagram, flow and links', async () => {
    renderApp(<ProjectsSection />)
    const card = screen.getAllByRole('article')[0]
    await userEvent.click(within(card).getByRole('button', { name: /Inspect Architecture/ }))
    const dialog = screen.getByRole('dialog')
    expect(within(dialog).getByRole('img', { name: /Up4Ever/ })).toBeInTheDocument()
    expect(within(dialog).getAllByRole('listitem').length).toBeGreaterThanOrEqual(5)
    expect(within(dialog).getByRole('link', { name: /Open live site/ })).toHaveAttribute('href', 'https://up4ever.me')
  })

  it('shows no live or repo links for Zynex ID', async () => {
    renderApp(<ProjectsSection />)
    const zynex = screen
      .getAllByRole('article')
      .find((a) => within(a).queryByRole('heading', { name: 'Zynex ID' }))!
    await userEvent.click(within(zynex).getByRole('button', { name: /Inspect Architecture/ }))
    expect(within(screen.getByRole('dialog')).queryAllByRole('link')).toHaveLength(0)
  })
})
