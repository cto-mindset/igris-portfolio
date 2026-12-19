import { useId } from 'react'
import type { DiagramId } from '../../data/types'

type Tone = 'plain' | 'core'
type NodeSpec = { x: number; y: number; w: number; h: number; title: string; sub?: string; tone?: Tone; dashed?: boolean }
type ZoneSpec = { x: number; y: number; w: number; h: number; label: string }
type LinkSpec = { d: string; dashed?: boolean }
type TextSpec = { x: number; y: number; s: string; anchor?: 'start' | 'middle' | 'end' }
type Spec = { h: number; zones: ZoneSpec[]; nodes: NodeSpec[]; links: LinkSpec[]; texts?: TextSpec[] }

const SPECS: Record<DiagramId, Spec> = {
  up4ever: {
    h: 274,
    zones: [
      { x: 10, y: 14, w: 196, h: 242, label: 'Student machine' },
      { x: 244, y: 14, w: 196, h: 242, label: 'Server' },
      { x: 478, y: 14, w: 152, h: 242, label: 'Teacher' },
    ],
    nodes: [
      { x: 24, y: 56, w: 168, h: 54, title: 'React client', sub: 'tab-switch + focus' },
      { x: 24, y: 160, w: 168, h: 54, title: 'Rust / Tauri agent', sub: 'screen capture', tone: 'core' },
      { x: 258, y: 56, w: 168, h: 54, title: 'Spring Boot API', sub: 'session policy', tone: 'core' },
      { x: 258, y: 160, w: 168, h: 54, title: 'PostgreSQL', sub: 'sessions, events' },
      { x: 492, y: 108, w: 124, h: 58, title: 'Dashboard', sub: 'live session' },
    ],
    links: [
      { d: 'M192 83H258' },
      { d: 'M192 187C226 187 224 100 258 100' },
      { d: 'M342 110V160' },
      { d: 'M426 83C460 83 458 130 492 130' },
    ],
  },
  algo: {
    h: 274,
    zones: [
      { x: 10, y: 14, w: 440, h: 242, label: 'Desktop app (Tauri v2)' },
      { x: 478, y: 14, w: 152, h: 242, label: 'Web' },
    ],
    nodes: [
      { x: 28, y: 62, w: 126, h: 54, title: 'React UI', sub: 'TypeScript' },
      { x: 202, y: 62, w: 128, h: 54, title: 'Rust runner', sub: 'compile + run', tone: 'core' },
      { x: 202, y: 160, w: 128, h: 54, title: 'Local store', sub: 'tracks + state' },
      { x: 492, y: 108, w: 124, h: 58, title: 'Web version', sub: 'shared UI code' },
    ],
    links: [
      { d: 'M154 89H202' },
      { d: 'M91 116C91 187 148 187 202 187' },
      { d: 'M330 187C400 187 420 137 492 137', dashed: true },
    ],
    texts: [{ x: 410, y: 178, s: 'sync', anchor: 'middle' }],
  },
  kiosk: {
    h: 294,
    zones: [{ x: 10, y: 10, w: 470, h: 274, label: 'Kiosk device (offline by default)' }],
    nodes: [
      { x: 24, y: 50, w: 126, h: 54, title: 'Touch UI', sub: 'React 19' },
      { x: 24, y: 190, w: 126, h: 54, title: 'Uzbek STT', sub: 'offline' },
      { x: 184, y: 120, w: 128, h: 54, title: 'Rust core', sub: 'Tauri v2', tone: 'core' },
      { x: 340, y: 44, w: 128, h: 54, title: 'SQLite FTS5', sub: 'AES-256-GCM' },
      { x: 340, y: 120, w: 128, h: 54, title: 'Ollama', sub: 'local model' },
      { x: 340, y: 198, w: 128, h: 54, title: 'Printer', sub: 'thermal receipt' },
      { x: 512, y: 120, w: 116, h: 54, title: 'Cloud RAG', sub: 'optional', dashed: true },
    ],
    links: [
      { d: 'M150 77C172 77 166 135 184 135' },
      { d: 'M150 217C172 217 166 159 184 159' },
      { d: 'M312 135C326 135 324 71 340 71' },
      { d: 'M312 147H340' },
      { d: 'M312 159C326 159 324 225 340 225' },
      { d: 'M468 147H512', dashed: true },
    ],
  },
  flow: {
    h: 274,
    zones: [{ x: 10, y: 14, w: 620, h: 242, label: 'Flow Studio (Tauri)' }],
    nodes: [
      { x: 24, y: 56, w: 128, h: 54, title: 'Flow canvas', sub: 'TypeScript' },
      { x: 184, y: 56, w: 128, h: 54, title: 'AST builder', sub: 'validate graph' },
      { x: 344, y: 56, w: 130, h: 54, title: 'Interpreter', sub: 'Rust, stepped', tone: 'core' },
      { x: 502, y: 56, w: 116, h: 54, title: 'Debugger', sub: 'active block' },
      { x: 344, y: 164, w: 130, h: 54, title: 'Var state', sub: 'per step' },
    ],
    links: [
      { d: 'M152 83H184' },
      { d: 'M312 83H344' },
      { d: 'M474 83H502' },
      { d: 'M409 110V164' },
      { d: 'M474 191C520 191 560 162 560 110' },
    ],
  },
  zynex: {
    h: 286,
    zones: [{ x: 250, y: 14, w: 380, h: 242, label: 'Docker' }],
    nodes: [
      { x: 20, y: 34, w: 142, h: 46, title: 'Product app' },
      { x: 20, y: 114, w: 142, h: 46, title: 'Product app' },
      { x: 20, y: 194, w: 142, h: 46, title: 'Product app' },
      { x: 274, y: 90, w: 174, h: 92, title: 'Zynex ID', sub: 'Spring Security · OIDC', tone: 'core' },
      { x: 498, y: 109, w: 118, h: 54, title: 'PostgreSQL', sub: 'users, clients' },
    ],
    links: [
      { d: 'M162 57C220 57 220 120 274 120' },
      { d: 'M162 137H274' },
      { d: 'M162 217C220 217 220 154 274 154' },
      { d: 'M448 137H498' },
    ],
    texts: [{ x: 185, y: 272, s: 'authorization code + tokens', anchor: 'middle' }],
  },
  tiriktasvir: {
    h: 260,
    zones: [
      { x: 10, y: 14, w: 196, h: 230, label: 'Mobile viewer' },
      { x: 244, y: 14, w: 386, h: 230, label: 'Backend & media' },
    ],
    nodes: [
      { x: 24, y: 60, w: 168, h: 54, title: 'Photo + QR', sub: 'printed trigger' },
      { x: 24, y: 154, w: 168, h: 54, title: 'WebAR client', sub: 'camera overlay', tone: 'core' },
      { x: 264, y: 104, w: 170, h: 58, title: 'Spring / Rust API', sub: 'mapping + media', tone: 'core' },
      { x: 476, y: 104, w: 136, h: 58, title: 'Asset store', sub: 'videos, targets' },
    ],
    links: [
      { d: 'M108 114V154' },
      { d: 'M192 181C230 181 226 133 264 133' },
      { d: 'M434 133H476' },
    ],
  },
  idbhelper: {
    h: 240,
    zones: [{ x: 10, y: 14, w: 620, h: 210, label: 'Browser origin (offline storage)' }],
    nodes: [
      { x: 28, y: 92, w: 136, h: 58, title: 'App code', sub: 'get / set / del' },
      { x: 198, y: 92, w: 144, h: 58, title: 'idb-helper', sub: 'Promise API', tone: 'core' },
      { x: 376, y: 92, w: 118, h: 58, title: 'Tx queue', sub: 'lazy open' },
      { x: 522, y: 92, w: 94, h: 58, title: 'IndexedDB', sub: 'object store' },
    ],
    links: [
      { d: 'M164 121H198' },
      { d: 'M342 121H376' },
      { d: 'M494 121H522' },
    ],
  },
}

export function Diagram({
  id,
  label,
  decorative = false,
}: {
  id: DiagramId
  label: string
  decorative?: boolean
}) {
  const s = SPECS[id]
  const markerId = useId()
  return (
    <svg
      viewBox={`0 0 640 ${s.h}`}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative || undefined}
      className="h-auto w-full"
    >
      <defs>
        <marker id={markerId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M0 0L8 4L0 8Z" className="fill-muted" />
        </marker>
      </defs>
      {s.zones.map((z) => (
        <g key={z.label}>
          <rect
            x={z.x}
            y={z.y}
            width={z.w}
            height={z.h}
            rx="3"
            className="fill-obsidian/75 stroke-hairline-strong"
            strokeDasharray="4 4"
          />
          <text x={z.x + 14} y={z.y + 23} className="fill-muted" fontFamily="var(--font-mono)" fontSize="11">
            {z.label}
          </text>
        </g>
      ))}
      {s.links.map((l) => (
        <path
          key={l.d}
          d={l.d}
          fill="none"
          className="stroke-muted"
          strokeWidth="1.25"
          strokeDasharray={l.dashed ? '4 4' : undefined}
          markerEnd={`url(#${markerId})`}
        />
      ))}
      {s.nodes.map((n) => (
        <g key={`${n.x}-${n.y}`}>
          <rect
            x={n.x}
            y={n.y}
            width={n.w}
            height={n.h}
            rx="3"
            className={`fill-card ${n.tone === 'core' ? 'stroke-accent/80' : 'stroke-hairline-strong'}`}
            strokeWidth={n.tone === 'core' ? '1.35' : '1'}
            strokeDasharray={n.dashed ? '4 4' : undefined}
          />
          <text
            x={n.x + n.w / 2}
            y={n.y + (n.sub ? n.h / 2 - 4 : n.h / 2 + 4)}
            textAnchor="middle"
            className="fill-ink"
            fontFamily="var(--font-mono)"
            fontSize="12"
            fontWeight="500"
          >
            {n.title}
          </text>
          {n.sub && (
            <text
              x={n.x + n.w / 2}
              y={n.y + n.h / 2 + 13}
              textAnchor="middle"
              className={n.tone === 'core' ? 'fill-accent' : 'fill-muted'}
              fontFamily="var(--font-mono)"
              fontSize="10.25"
            >
              {n.sub}
            </text>
          )}
        </g>
      ))}
      {s.texts?.map((t) => (
        <text key={t.s} x={t.x} y={t.y} textAnchor={t.anchor ?? 'start'} className="fill-faint" fontFamily="var(--font-mono)" fontSize="10.5">
          {t.s}
        </text>
      ))}
    </svg>
  )
}
