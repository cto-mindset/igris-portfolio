import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import { StackAndMentor } from './StackAndMentor'
import { Footer } from './Footer'
import { renderApp } from '../test/utils'

describe('StackAndMentor', () => {
  it('renders the four stack columns', () => {
    renderApp(<StackAndMentor />)
    for (const t of ['Backend & Distributed', 'Desktop & Systems', 'Frontend & UI', 'Data & Infrastructure']) {
      expect(screen.getByRole('heading', { name: t })).toBeInTheDocument()
    }
  })
  it('describes verified experience and mentorship', () => {
    renderApp(<StackAndMentor />)
    expect(screen.getByText('Buston Software LLC')).toBeInTheDocument()
    expect(screen.getByText('Center for the Development of Digital Education')).toBeInTheDocument()
    expect(screen.getByText('IT Park Karakalpakstan LLC')).toBeInTheDocument()
    expect(screen.getByText('TATU')).toBeInTheDocument()
    expect(screen.getByText('Zynex / Dylan Labs')).toBeInTheDocument()
    expect(screen.getByText(/Al-Xorazmiy vorislari/)).toBeInTheDocument()
    expect(screen.getByText(/across 4 student cohorts/)).toBeInTheDocument()
  })
})

describe('Footer', () => {
  it('shows the exact footer text', () => {
    renderApp(<Footer />)
    expect(
      screen.getByText('© 2026 igris.uz — Dilshod Fayzullayev. Built with React, TypeScript & Tailwind CSS.'),
    ).toBeInTheDocument()
  })
})
