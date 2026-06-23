import { motion } from 'framer-motion'
import { useTranslation } from '../../i18n/LanguageContext'
import { AnimatedSection } from '../ui/AnimatedSection'
import { SectionTitle } from '../ui/SectionTitle'

export function Backend() {
  const { t } = useTranslation()

  return (
    <AnimatedSection className="backend" id="backend" delay={0.1}>
      <SectionTitle
        label={t.backend.label}
        title={t.backend.title}
        description={t.backend.description}
      />

      <div className="backend__list">
        {t.backend.items.map((skill, i) => (
          <motion.div
            key={skill.name}
            className="backend__item"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ x: 8 }}
          >
            <span className="backend__dot" />
            <span className="backend__name">{skill.name}</span>
          </motion.div>
        ))}
      </div>
    </AnimatedSection>
  )
}
