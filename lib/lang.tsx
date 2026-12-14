'use client'
import { createContext, useContext, useEffect, useState } from 'react'
import en from '@/locales/en'
import hi from '@/locales/hi'
import mr from '@/locales/mr'

export type Lang = 'en' | 'hi' | 'mr'

const translations = { en, hi, mr }

interface LangContextType {
  lang: Lang
  setLang: (l: Lang) => void
  t: typeof en
}

const LangContext = createContext<LangContextType>({
  lang: 'en',
  setLang: () => {},
  t: en,
})

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')

  useEffect(() => {
    const stored = localStorage.getItem('lang') as Lang | null
    if (stored && ['en', 'hi', 'mr'].includes(stored)) {
      setLangState(stored)
    }
  }, [])

  const setLang = (l: Lang) => {
    setLangState(l)
    localStorage.setItem('lang', l)
    document.documentElement.lang = l
  }

  return (
    <LangContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  return useContext(LangContext)
}

