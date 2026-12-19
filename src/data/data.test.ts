import { describe, expect, it } from 'vitest'
import { projects } from './projects'
import { notes } from './notes'
import { experience, learning, site } from '../config/site'
import type { L10n } from '../lib/i18n'

function leaves(v: unknown, out: L10n<unknown>[] = []): L10n<unknown>[] {
  if (v && typeof v === 'object') {
    if ('en' in v && 'uz' in v) out.push(v as L10n<unknown>)
    else Object.values(v).forEach((x) => leaves(x, out))
  }
  return out
}

describe('content data', () => {
  it('has all seven projects, in order', () => {
    expect(projects.map((p) => p.name)).toEqual([
      'Up4Ever',
      'AlgoJava & AlgoJS',
      "Ellikqal'a Civic AI Infokiosk",
      'Flow Studio',
      'Zynex ID',
      'TirikTasvir (ViviPic)',
      'idb-helper (NPM)',
    ])
  })

  it('has non-empty en and uz for every localized field', () => {
    for (const l of leaves([projects, notes, site, experience, learning])) {
      const empty = (x: unknown) => (Array.isArray(x) ? x.length === 0 || x.some((s) => !s) : !x)
      expect(empty(l.en)).toBe(false)
      expect(empty(l.uz)).toBe(false)
    }
  })

  it('keeps arrays the same length across languages', () => {
    for (const p of projects) {
      const a = p.architecture
      expect(a.flow.en.length).toBe(a.flow.uz.length)
      expect(a.security.en.length).toBe(a.security.uz.length)
      expect(a.performance.en.length).toBe(a.performance.uz.length)
    }
  })

  it('exposes live/repo links only for Up4Ever and AlgoJava', () => {
    for (const p of projects) {
      const has = Boolean(p.links.live || p.links.repo)
      expect(has).toBe(p.id === 'up4ever' || p.id === 'algojava')
    }
    expect(projects[0].links.live).toBe('https://up4ever.me')
    expect(projects[1].links.live).toBe('https://algojava.igris.uz')
  })

  it('has the three notes with exact titles', () => {
    expect(notes.map((n) => n.title.en)).toEqual([
      'Architecting Offline-First Desktop Apps with Rust, Tauri v2, and SQLite WAL',
      'Zero-Trust Anti-Cheating Proctoring: Bridging Web Exams with Native Rust Agents',
      'Self-Hosting Production Services on Ubuntu with Docker & Cloudflare Tunnels',
    ])
  })

  it('carries the contact facts from the brief', () => {
    expect(site.email).toBe('fullstack.dev.uz@gmail.com')
    expect(site.telegramUsername).toBe('cto_mindset')
    expect(site.links.github).toBe('https://github.com/cto-mindset/')
    expect(site.links.linkedin).toBe('https://www.linkedin.com/in/cto-mindset')
    expect(site.links.upwork).toBe(
      'https://www.upwork.com/freelancers/~018d072c1a9ce9a5f2?mp_source=share',
    )
    expect(site.status.items.map((s) => s.host)).toEqual([
      'igris.uz',
      'algojava.igris.uz',
      'up4ever.me',
      'Ubuntu Homelab Node',
    ])
    expect(site.footer).toBe(
      '© 2026 igris.uz — Dilshod Fayzullayev. Built with React, TypeScript & Tailwind CSS.',
    )
  })
})
