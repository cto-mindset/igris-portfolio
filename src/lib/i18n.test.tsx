import { describe, expect, it, vi } from 'vitest'
import { act, render, renderHook } from '@testing-library/react'
import type { ReactNode } from 'react'
import { I18nProvider } from './I18nProvider'
import { useI18n } from './i18n'

const wrapper = ({ children }: { children: ReactNode }) => <I18nProvider>{children}</I18nProvider>

describe('i18n', () => {
  it('defaults to en with empty storage', () => {
    const { result } = renderHook(() => useI18n(), { wrapper })
    expect(result.current.lang).toBe('en')
  })

  it('setLang persists, translates and updates <html lang>', () => {
    const { result } = renderHook(() => useI18n(), { wrapper })
    act(() => result.current.setLang('uz'))
    expect(localStorage.getItem('igris.lang')).toBe('uz')
    expect(result.current.t({ en: 'a', uz: 'b' })).toBe('b')
    expect(document.documentElement.lang).toBe('uz')
  })

  it('falls back to en for a corrupt stored value', () => {
    localStorage.setItem('igris.lang', 'xx')
    const { result } = renderHook(() => useI18n(), { wrapper })
    expect(result.current.lang).toBe('en')
  })

  it('survives unavailable storage', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    const { result } = renderHook(() => useI18n(), { wrapper })
    expect(result.current.lang).toBe('en')
    expect(() => act(() => result.current.setLang('uz'))).not.toThrow()
    expect(result.current.lang).toBe('uz')
  })

  it('throws a clear error outside the provider', () => {
    function Probe() {
      useI18n()
      return null
    }
    vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<Probe />)).toThrow(/I18nProvider/)
  })
})
