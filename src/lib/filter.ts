import type { Category, Project } from '../data/types'

export function filterProjects(list: Project[], cat: Category | 'all'): Project[] {
  return cat === 'all' ? list : list.filter((p) => p.category.includes(cat))
}
