import { describe, expect, it } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TechNotesSection } from './TechNotesSection'
import { renderApp } from '../test/utils'

describe('TechNotesSection', () => {
  it('lists the three notes with reading time', () => {
    renderApp(<TechNotesSection />)
    expect(screen.getAllByRole('button', { name: /min read/ })).toHaveLength(3)
    expect(screen.getByText('Architecting Offline-First Desktop Apps with Rust, Tauri v2, and SQLite WAL')).toBeInTheDocument()
  })

  it('opens the reader modal with rendered headings and a code block', async () => {
    renderApp(<TechNotesSection />)
    await userEvent.click(screen.getAllByRole('button', { name: /min read/ })[0])
    const dialog = screen.getByRole('dialog')
    expect(within(dialog).getAllByRole('heading', { level: 2 }).length).toBeGreaterThan(1)
    expect(dialog.querySelector('pre code')).not.toBeNull()
  })

  it('shows the Uzbek title when the stored language is uz', () => {
    localStorage.setItem('igris.lang', 'uz')
    renderApp(<TechNotesSection />)
    expect(screen.getByText(/Rust, Tauri v2 va SQLite WAL bilan/)).toBeInTheDocument()
  })
})
