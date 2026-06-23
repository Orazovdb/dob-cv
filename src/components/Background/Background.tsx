import { motion, useScroll, useSpring, useTransform } from 'framer-motion'

export function Background() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 28,
    restDelta: 0.001,
  })

  const backgroundColor = useTransform(
    progress,
    [0, 0.33, 0.66, 1],
    ['#06060b', '#09061a', '#061014', '#0b0618'],
  )

  const primaryOrbBackground = useTransform(
    progress,
    [0, 0.5, 1],
    [
      'rgba(99, 102, 241, 0.22)',
      'rgba(139, 92, 246, 0.2)',
      'rgba(34, 211, 238, 0.18)',
    ],
  )

  const secondaryOrbBackground = useTransform(
    progress,
    [0, 0.5, 1],
    [
      'rgba(34, 211, 238, 0.12)',
      'rgba(99, 102, 241, 0.14)',
      'rgba(139, 92, 246, 0.16)',
    ],
  )

  const primaryOrbX = useTransform(progress, [0, 1], [0, 140])
  const primaryOrbY = useTransform(progress, [0, 1], [0, 320])
  const secondaryOrbX = useTransform(progress, [0, 1], [0, -120])
  const secondaryOrbY = useTransform(progress, [0, 1], [0, -260])

  const gridOpacity = useTransform(progress, [0, 1], [0.9, 0.45])

  return (
    <motion.div
      className="background"
      style={{ backgroundColor }}
      aria-hidden="true"
    >
      <motion.div
        className="background__orb background__orb--primary"
        style={{
          backgroundColor: primaryOrbBackground,
          x: primaryOrbX,
          y: primaryOrbY,
        }}
        animate={{ scale: [1, 1.08, 0.96, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="background__orb background__orb--secondary"
        style={{
          backgroundColor: secondaryOrbBackground,
          x: secondaryOrbX,
          y: secondaryOrbY,
        }}
        animate={{ scale: [1, 0.94, 1.06, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div className="background__grid" style={{ opacity: gridOpacity }} />
    </motion.div>
  )
}
