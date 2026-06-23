import { motion, type HTMLMotionProps } from 'framer-motion'
import { profile } from '../../data/profile'
import { useTranslation } from '../../i18n/LanguageContext'

type CvDownloadButtonProps = {
  variant?: 'primary' | 'ghost' | 'link'
} & Pick<HTMLMotionProps<'a'>, 'className'>

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 3v12m0 0 4-4m-4 4-4-4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" strokeLinecap="round" />
    </svg>
  )
}

export function CvDownloadButton({
  variant = 'ghost',
  className = '',
}: CvDownloadButtonProps) {
  const { t } = useTranslation()

  return (
    <motion.a
      href={profile.cv}
      download={profile.cvFileName}
      className={`cv-download cv-download--${variant} ${className}`.trim()}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <DownloadIcon />
      {t.cv.downloadBtn}
    </motion.a>
  )
}
