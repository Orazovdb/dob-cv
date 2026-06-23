import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { translations } from './translations'
import type { Language, NavLink, Translation } from './types'

const STORAGE_KEY = 'dob-cv-language'

type LanguageContextValue = {
  language: Language
  t: Translation
  navLinks: NavLink[]
  setLanguage: (language: Language) => void
  toggleLanguage: () => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function getInitialLanguage(): Language {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === 'ru' || stored === 'en') return stored

  return navigator.language.startsWith('ru') ? 'ru' : 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage)

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next)
    localStorage.setItem(STORAGE_KEY, next)
  }, [])

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'ru' ? 'en' : 'ru')
  }, [language, setLanguage])

  const t = translations[language]

  const navLinks = useMemo<NavLink[]>(
    () => [
      { id: 'about', label: t.nav.about },
      { id: 'skills', label: t.nav.skills },
      { id: 'backend', label: t.nav.backend },
      { id: 'contact', label: t.nav.contact },
    ],
    [t],
  )

  useEffect(() => {
    document.documentElement.lang = language
    document.title = t.meta.title

    const meta = document.querySelector('meta[name="description"]')
    meta?.setAttribute('content', t.meta.description)
  }, [language, t])

  const value = useMemo(
    () => ({ language, t, navLinks, setLanguage, toggleLanguage }),
    [language, t, navLinks, setLanguage, toggleLanguage],
  )

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  )
}

export function useTranslation() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useTranslation must be used within LanguageProvider')
  }
  return context
}
