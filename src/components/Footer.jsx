import {
  motion,
  useReducedMotion
} from 'motion/react'

import { ArrowUp } from 'lucide-react'

function Footer() {

  const currentYear = new Date().getFullYear()

  const reduceMotion = useReducedMotion()

  return (

    <footer
      className="bg-background border-t border-border"
    >

      <div className="max-w-[1440px] mx-auto
                      px-5 sm:px-8 lg:px-14
                      py-8 lg:py-10">

        <motion.div

          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 15 }
          }

          whileInView={{
            opacity: 1,
            y: 0
          }}

          viewport={{
            once: true,
            amount: 0.15
          }}

          transition={{
            duration: reduceMotion ? 0 : 0.6,
            ease: [0.22, 1, 0.36, 1]
          }}

          className="grid grid-cols-1
                     md:grid-cols-[1fr_auto_1fr]
                     items-center
                     justify-items-center
                     gap-7"

        >

          {/* Personal branding */}

          <a

            href="#home"

            aria-label="Shaista Salam - Home"

            className="group flex items-center
                       gap-3 md:justify-self-start"

          >

            {/* Logo */}

            <div

              className="relative w-9 h-9
                         shrink-0 bg-heading
                         flex items-center justify-center
                         transition-all duration-300
                         group-hover:bg-primary
                         group-focus-visible:bg-primary
                         motion-safe:group-hover:-translate-y-0.5
                         motion-safe:group-active:scale-95"

            >

              <span className="font-heading font-bold
                               text-white text-sm
                               tracking-[-0.1em]">

                SS

              </span>

              <span

                aria-hidden="true"

                className="absolute bottom-1 right-1
                           w-1.5 h-1.5 bg-primary
                           group-hover:bg-heading
                           group-focus-visible:bg-heading
                           transition-colors duration-300"

              />

            </div>

            {/* Name */}

            <span className="font-heading
                             text-base font-semibold
                             tracking-tight
                             transition-colors duration-300
                             group-hover:text-primary-hover
                             group-focus-visible:text-primary-hover">

              Shaista Salam

            </span>

          </a>

          {/* Copyright */}

          <div className="text-center">

            <p className="font-body text-sm
                          text-muted">

              © {currentYear} Shaista Salam.
              All rights reserved.

            </p>

            <p className="font-code text-[10px]
                          uppercase tracking-[0.12em]
                          text-muted mt-2">

              Designed & Developed by Shaista Salam

            </p>

          </div>

          {/* Back to top */}

          <a

            href="#home"

            className="group flex items-center
                       gap-3 text-sm font-medium
                       text-heading
                       md:justify-self-end
                       hover:text-primary-hover
                       focus-visible:text-primary-hover
                       transition-colors duration-300"

          >

            Back to top

            <span

              className="flex items-center
                         justify-center
                         w-10 h-10 rounded-full
                         border border-border
                         group-hover:bg-heading
                         group-hover:border-heading
                         group-hover:text-white
                         group-focus-visible:bg-heading
                         group-focus-visible:text-white
                         transition-all duration-300
                         motion-safe:group-hover:-translate-y-0.5
                         motion-safe:group-active:scale-95"

            >

              <ArrowUp

                size={17}

                strokeWidth={1.8}

                aria-hidden="true"

                className="transition-transform
                           duration-300
                           motion-safe:group-hover:-translate-y-1
                           motion-safe:group-focus-visible:-translate-y-1"

              />

            </span>

          </a>

        </motion.div>

      </div>

    </footer>

  )
}

export default Footer