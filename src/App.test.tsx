import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import App from './App'
import indexHtml from '../index.html?raw'

describe('App', () => {
  it('renders the page shell with the four anchor sections and sets document title', () => {
    const { container } = render(<App />)
    expect(document.title).toContain('Dilshod Fayzullayev')
    expect(container.querySelector('main#top')).toBeInTheDocument()
    for (const id of ['projects', 'notes', 'stack', 'contact']) {
      expect(container.querySelector(`section#${id}`)).toBeInTheDocument()
    }
  })

  it('has clean UTF-8 em-dashes and no mojibake in index.html', () => {
    expect(indexHtml).not.toContain('вЂ')
    expect(indexHtml).toContain('Dilshod Fayzullayev — Full-Stack')
  })
})
