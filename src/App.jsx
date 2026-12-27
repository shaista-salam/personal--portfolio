import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'

function App() {
  const reduceMotion = useReducedMotion()

  return (
    <main className="min-h-screen flex flex-col
                     items-center justify-center
                     bg-background px-6 text-center">

      <motion.p
        initial={{ opacity: 0, y: reduceMotion ? 0 : -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="font-code text-primary text-sm
                   tracking-[0.3em] uppercase mb-6"
      >
        Full-Stack Developer
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: reduceMotion ? 0 : 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="font-heading text-5xl md:text-8xl
                   font-bold text-heading tracking-tight"
      >
        Shaista Salam
        <span className="text-primary">.</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="font-body text-muted text-lg mt-6"
      >
        Building my personal portfolio from scratch.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="flex items-center gap-4 mt-8"
      >
        <motion.a
          href="https://github.com/shaista-salam"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={reduceMotion ? {} : { y: -4 }}
          whileTap={reduceMotion ? {} : { scale: 0.96 }}
          className="flex items-center gap-2
                     bg-primary text-background font-semibold
                     px-7 py-3 rounded-full
                     hover:bg-primary-hover
                     transition-colors duration-300"
        >
          <FaGithub size={20} />
          View GitHub
          <ArrowUpRight size={18} />
        </motion.a>

      </motion.div>

    </main>
  )
}

export default App