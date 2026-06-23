import { motion } from 'framer-motion'
import { useTranslation } from '../../i18n/LanguageContext'
import type { Language } from '../../i18n/types'

const languages: { code: Language; label: string }[] = [
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
]

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useTranslation()

  return (
    <div className="lang-switcher" role="group" aria-label={t.language.switchTo}>
      {languages.map(({ code, label }) => (
        <motion.button
          key={code}
          type="button"
          className={`lang-switcher__btn ${language === code ? 'lang-switcher__btn--active' : ''}`}
          onClick={() => setLanguage(code)}
          whileTap={{ scale: 0.95 }}
          aria-pressed={language === code}
        >
          {label}
        </motion.button>
      ))}
    </div>
  )
}
