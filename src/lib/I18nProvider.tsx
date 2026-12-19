import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { I18nContext, STORAGE_KEY, type I18nValue, type L10n, type Lang } from './i18n'

function readStoredLang(): Lang {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return v === 'uz' ? 'uz' : 'en'
  } catch {
    return 'en'
  }
}

const TITLES: Record<Lang, string> = {
  en: 'Dilshod Fayzullayev — Full-Stack & Systems Engineer | igris.uz',
  uz: 'Dilshod Fayzullayev — Full-Stack va tizim muhandisi | igris.uz',
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readStoredLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = TITLES[lang]
  }, [lang])

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem(STORAGE_KEY, l)
    } catch {
      /* storage unavailable: language still switches for this session */
    }
  }, [])

  const value = useMemo<I18nValue>(
    () => ({ lang, setLang, t: <T,>(v: L10n<T>) => v[lang] }),
    [lang, setLang],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
