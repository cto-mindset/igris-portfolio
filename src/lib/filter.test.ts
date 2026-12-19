import { describe, expect, it } from 'vitest'
import { filterProjects } from './filter'
import type { Project } from '../data/types'

const mk = (id: string, category: Project['category']): Project => ({
  id,
  name: id,
  category,
  status: 'production',
  role: { en: 'Engineer', uz: 'Muhandis' },
  summary: { problem: { en: '', uz: '' }, solution: { en: '', uz: '' } },
  tags: [],
  links: {},
  architecture: {
    diagram: 'zynex',
    flow: { en: [], uz: [] },
    security: { en: [], uz: [] },
    performance: { en: [], uz: [] },
  },
})

const list = [mk('a', ['backend']), mk('b', ['desktop']), mk('c', ['desktop', 'ai'])]

describe('filterProjects', () => {
  it('returns everything for "all"', () => {
    expect(filterProjects(list, 'all')).toHaveLength(3)
  })
  it('matches any listed category', () => {
    expect(filterProjects(list, 'desktop').map((p) => p.id)).toEqual(['b', 'c'])
    expect(filterProjects(list, 'ai').map((p) => p.id)).toEqual(['c'])
  })
})
