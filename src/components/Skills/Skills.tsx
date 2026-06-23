import { motion } from 'framer-motion'
import { useTranslation } from '../../i18n/LanguageContext'
import { AnimatedSection } from '../ui/AnimatedSection'
import { SectionTitle } from '../ui/SectionTitle'

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export function Skills() {
  const { t } = useTranslation()

  return (
    <AnimatedSection className="skills" id="skills">
      <SectionTitle
        label={t.skills.label}
        title={t.skills.title}
        description={t.skills.description}
      />

      <div className="skills__grid">
        {t.skills.items.map((skill, i) => (
          <motion.article
            key={skill.name}
            className="skills__card"
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-40px' }}
            whileHover={{
              y: -6,
              borderColor: 'rgba(99, 102, 241, 0.4)',
              transition: { duration: 0.2 },
            }}
          >
            <h3 className="skills__card-name">{skill.name}</h3>
            <span className="skills__card-years">{skill.years}</span>
          </motion.article>
        ))}
      </div>

      <motion.p
        className="skills__note"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        {t.skills.mobileNote}
      </motion.p>
    </AnimatedSection>
  )
}
