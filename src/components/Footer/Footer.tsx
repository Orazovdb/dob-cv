import { motion } from 'framer-motion'
import { useTranslation } from '../../i18n/LanguageContext'

export function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <p>© {year} {t.footer.copyright}</p>
    </motion.footer>
  )
}
