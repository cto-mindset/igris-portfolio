import type { L10n } from '../lib/i18n'

export type Category = 'backend' | 'desktop' | 'ai'
export type DiagramId = 'up4ever' | 'algo' | 'kiosk' | 'flow' | 'zynex' | 'tiriktasvir' | 'idbhelper'
export type ProjectStatus = 'production' | 'active' | 'shipped'

export type Architecture = {
  diagram: DiagramId
  flow: L10n<string[]>
  security: L10n<string[]>
  performance: L10n<string[]>
}

export type Project = {
  id: string
  name: string
  host?: string
  category: Category[]
  status: ProjectStatus
  role: L10n
  summary: { problem: L10n; solution: L10n }
  tags: string[]
  links: { live?: string; repo?: string }
  architecture: Architecture
}

export type Note = {
  id: string
  title: L10n
  minutes: number
  tags: string[]
  /** markdown-lite: ##/### headings, paragraphs, "-" lists, fenced code, `inline` */
  body: L10n
}
