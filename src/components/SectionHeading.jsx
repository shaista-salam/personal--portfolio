import { motion, useReducedMotion } from 'motion/react'

function SectionHeading({ children, className = '' }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.h2
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 25 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`font-heading font-bold
        text-4xl sm:text-5xl lg:text-6xl
        tracking-[-0.065em] leading-[1]
        ${className}`}
    >
      {children}

      <motion.span
        initial={
          reduceMotion
            ? false
            : { opacity: 0, scale: 0.5 }
        }
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.4,
          delay: 0.4,
          ease: 'easeOut',
        }}
        className="inline-block text-primary"
      >
        .
      </motion.span>
    </motion.h2>
  )
}

export default SectionHeading