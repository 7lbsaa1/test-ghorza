import * as React from 'react'
import { copy, type Copy, type Lang } from './copy'

type LanguageCtx = {
  lang: Lang
  dir: 'rtl' | 'ltr'
  t: Copy
  setLang: (l: Lang) => void
  toggleLang: () => void
  /** Picks the Arabic or the English string. */
  pick: (ar: string, en: string) => string
}

const Ctx = React.createContext<LanguageCtx | null>(null)

const STORAGE_KEY = 'ghorza-lang'

function readLang(): Lang {
  if (typeof window === 'undefined') return 'ar'
  const saved = window.localStorage.getItem(STORAGE_KEY)
  return saved === 'en' ? 'en' : 'ar'
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = React.useState<Lang>(readLang)

  React.useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = lang === 'ar' ? 'rtl' : 'ltr'
    window.localStorage.setItem(STORAGE_KEY, lang)
  }, [lang])

  const value = React.useMemo<LanguageCtx>(
    () => ({
      lang,
      dir: lang === 'ar' ? 'rtl' : 'ltr',
      t: copy[lang],
      setLang: setLangState,
      toggleLang: () => setLangState((l) => (l === 'ar' ? 'en' : 'ar')),
      pick: (ar: string, en: string) => (lang === 'ar' ? ar : en),
    }),
    [lang],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useLang() {
  const ctx = React.useContext(Ctx)
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider')
  return ctx
}
