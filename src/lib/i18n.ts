import { createContext, useContext } from 'react'

export type Lang = 'en' | 'uz'
export type L10n<T = string> = { en: T; uz: T }

export type I18nValue = {
  lang: Lang
  setLang: (l: Lang) => void
  t: <T>(v: L10n<T>) => T
}

export const STORAGE_KEY = 'igris.lang'

export const I18nContext = createContext<I18nValue | null>(null)

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>')
  return ctx
}
