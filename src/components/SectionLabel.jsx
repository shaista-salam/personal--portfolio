import { motion, useReducedMotion } from 'motion/react'

function SectionLabel({ number, title }) {
  const reduceMotion = useReducedMotion()

  return (
    <div className="flex items-center gap-3">

      <motion.span
        initial={reduceMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="font-code text-xs text-primary font-medium"
      >
        {number}
      </motion.span>

      <motion.span
        initial={reduceMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.6,
          delay: 0.1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="w-8 h-px bg-border origin-left"
      />

      <motion.span
        initial={
          reduceMotion ? false : { opacity: 0, x: -8 }
        }
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.5,
          delay: 0.25,
          ease: 'easeOut',
        }}
        className="font-code text-xs uppercase
                   tracking-[0.18em] text-muted"
      >
        {title}
      </motion.span>

    </div>
  )
}

export default SectionLabel