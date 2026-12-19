import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import { Hero } from './Hero'
import { renderApp } from '../test/utils'

describe('Hero', () => {
  it('shows the exact headline, eyebrow and CTAs', () => {
    renderApp(<Hero />)
    expect(screen.getByRole('heading', { level: 1, name: 'Dilshod Fayzullayev' })).toBeInTheDocument()
    expect(screen.getByText('Full-Stack & Systems Engineer • Uzbekistan')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Explore Architecture' })).toHaveAttribute('href', '#projects')
    expect(screen.getByRole('link', { name: 'Send Message' })).toHaveAttribute('href', '#contact')
  })

  it('lists the four stack items', () => {
    renderApp(<Hero />)
    for (const s of ['Java 21 & Spring Boot', 'Rust & Tauri v2', 'React 19 & TypeScript', 'Self-Hosted Linux']) {
      expect(screen.getByText(s)).toBeInTheDocument()
    }
  })

  it('renders Uzbek copy when the stored language is uz', () => {
    localStorage.setItem('igris.lang', 'uz')
    renderApp(<Hero />)
    expect(screen.getByRole('link', { name: 'Xabar yuborish' })).toHaveAttribute('href', '#contact')
  })

  it('describes the infrastructure diagram for assistive tech', () => {
    renderApp(<Hero />)
    expect(screen.getByRole('img', { name: /edge, tunnel, homelab node/ })).toBeInTheDocument()
  })
})
