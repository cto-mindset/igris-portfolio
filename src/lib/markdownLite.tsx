import type { ReactNode } from 'react'

function inline(text: string, keyBase: string): ReactNode[] {
  return text.split(/(`[^`]+`)/g).map((part, i) =>
    part.startsWith('`') && part.endsWith('`') && part.length > 2 ? (
      <code
        key={`${keyBase}-${i}`}
        className="rounded border border-hairline bg-white/[0.05] px-1.5 py-0.5 font-mono text-[0.84em] text-ink"
      >
        {part.slice(1, -1)}
      </code>
    ) : (
      part
    ),
  )
}

/** Tiny, dependency-free markdown subset. Output is React text nodes only (no HTML injection). */
export function renderMarkdownLite(src: string): ReactNode {
  const lines = src.replace(/\r\n/g, '\n').split('\n')
  const out: ReactNode[] = []
  let i = 0
  let k = 0

  while (i < lines.length) {
    const line = lines[i]
    if (line.trim() === '') {
      i++
      continue
    }
    if (line.startsWith('```')) {
      const buf: string[] = []
      i++
      while (i < lines.length && !lines[i].startsWith('```')) buf.push(lines[i++])
      i++
      out.push(
        <pre
          key={k++}
          className="hairline my-6 overflow-x-auto rounded-xl bg-obsidian px-4 py-3.5 font-mono text-[0.8125rem] leading-[1.7] text-ink [tab-size:2]"
        >
          <code>{buf.join('\n')}</code>
        </pre>,
      )
      continue
    }
    const h = /^(#{2,3})\s+(.*)$/.exec(line)
    if (h) {
      const Tag = h[1].length === 2 ? 'h2' : 'h3'
      out.push(
        <Tag
          key={k++}
          className={
            Tag === 'h2'
              ? 'mt-10 mb-3 border-b border-hairline pb-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink'
              : 'mt-7 mb-2 font-display text-base font-semibold tracking-[-0.015em] text-ink'
          }
        >
          {h[2]}
        </Tag>,
      )
      i++
      continue
    }
    if (/^-\s+/.test(line)) {
      const items: string[] = []
      while (i < lines.length && /^-\s+/.test(lines[i])) items.push(lines[i++].replace(/^-\s+/, ''))
      out.push(
        <ul key={k++} className="my-4 list-disc space-y-2 pl-5 leading-[1.75] text-[#b8b8c2] marker:text-faint">
          {items.map((it, n) => (
            <li key={n}>{inline(it, `li${k}-${n}`)}</li>
          ))}
        </ul>,
      )
      continue
    }
    const para: string[] = []
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].startsWith('```') &&
      !/^#{2,3}\s/.test(lines[i]) &&
      !/^-\s+/.test(lines[i])
    ) {
      para.push(lines[i++])
    }
    out.push(
      <p key={k++} className="my-4 leading-[1.78] text-[#b8b8c2] text-pretty">
        {inline(para.join(' '), `p${k}`)}
      </p>,
    )
  }
  return out
}
