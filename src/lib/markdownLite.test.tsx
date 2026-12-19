import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { renderMarkdownLite } from './markdownLite'

describe('renderMarkdownLite', () => {
  it('renders headings, paragraphs, lists, code and inline code', () => {
    const src = '## Title\n\nSome `inline` text.\n\n- one\n- two\n\n```rust\nlet x = 1;\n```'
    const { container } = render(<div>{renderMarkdownLite(src)}</div>)
    expect(screen.getByRole('heading', { level: 2, name: 'Title' })).toBeInTheDocument()
    expect(container.querySelectorAll('li')).toHaveLength(2)
    expect(container.querySelector('pre code')?.textContent).toBe('let x = 1;')
    expect(container.querySelector('p code')?.textContent).toBe('inline')
  })
  it('never injects HTML', () => {
    const { container } = render(<div>{renderMarkdownLite('hello <script>alert(1)</script>')}</div>)
    expect(container.querySelector('script')).toBeNull()
    expect(container.textContent).toContain('<script>')
  })
})
