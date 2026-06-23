import { motion } from 'framer-motion'
import { CvDownloadButton } from '../CvDownloadButton/CvDownloadButton'
import { profile } from '../../data/profile'
import { useTranslation } from '../../i18n/LanguageContext'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export function Hero() {
  const { t } = useTranslation()

  return (
    <section className="hero" id="about">
      <motion.div
        className="hero__content"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div className="hero__badge" variants={item}>
          <span className="hero__badge-dot" />
          {t.hero.badge}
        </motion.div>

        <motion.h1 className="hero__title" variants={item}>
          {profile.name}
          <span className="hero__title-accent">.</span>
        </motion.h1>

        <motion.p className="hero__role" variants={item}>
          {t.hero.role}
        </motion.p>

        <motion.p className="hero__greeting" variants={item}>
          {t.hero.greeting}
        </motion.p>

        <motion.div className="hero__actions" variants={item}>
          <motion.a
            href="#skills"
            className="hero__btn hero__btn--primary"
            whileHover={{
              scale: 1.03,
              boxShadow: '0 0 40px rgba(99, 102, 241, 0.35)',
            }}
            whileTap={{ scale: 0.98 }}
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            {t.hero.experienceBtn}
          </motion.a>
          <motion.a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hero__btn hero__btn--ghost"
            whileHover={{ scale: 1.03, borderColor: 'var(--accent-cyan)' }}
            whileTap={{ scale: 0.98 }}
          >
            GitHub
          </motion.a>
          <CvDownloadButton variant="ghost" className="hero__btn" />
        </motion.div>
      </motion.div>

      <motion.div
        className="hero__visual"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="hero__card">
          <div className="hero__card-glow" />
          <div className="hero__card-inner">
            <div className="hero__avatar">
              <img
                src={profile.avatar}
                alt={profile.name}
                className="hero__avatar-image"
              />
            </div>
            <div className="hero__card-info">
              <span className="hero__card-name">{profile.name}</span>
              <span className="hero__card-stack">React · TypeScript · RN</span>
            </div>
            <div className="hero__card-tags">
              {t.hero.tags.map((tag, i) => (
                <motion.span
                  key={tag}
                  className="hero__card-tag"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
