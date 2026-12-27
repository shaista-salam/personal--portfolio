import {
  motion,
  useReducedMotion
} from 'motion/react'

import { ArrowUpRight } from 'lucide-react'

import SectionLabel from '../components/SectionLabel'

const personalDetails = [

  {
    label: 'Based in',
    value: 'Kochi, Kerala, India'
  },

  {
    label: 'Education',
    value: 'B.Tech in Computer Science & Engineering'
  },

  {
    label: 'University',
    value: 'Jain University, Kochi'
  },

  {
    label: 'Graduation',
    value: '2028'
  },

  {
    label: 'Primary focus',
    value: 'Full-Stack Development'
  }

]

function About() {

  const reduceMotion = useReducedMotion()

  return (

    <section
      id="about"
      className="border-t border-border"
    >

      <div className="max-w-[1440px] mx-auto
                      px-5 sm:px-8 lg:px-14
                      py-20 lg:py-32">

        <div className="grid grid-cols-1
                        lg:grid-cols-[0.8fr_1.2fr]
                        gap-12 lg:gap-20">

          {/* LEFT COLUMN */}

          <motion.div

            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 35
            }}

            whileInView={{
              opacity: 1,
              y: 0
            }}

            viewport={{
              once: true,
              amount: 0.2
            }}

            transition={{
              duration: 0.7,
              ease: 'easeOut'
            }}

          >

            <SectionLabel
              number="01"
              title="About"
            />

            <h2 className="font-heading font-bold
                           text-6xl sm:text-7xl
                           lg:text-8xl
                           tracking-[-0.075em]
                           leading-[0.95]
                           mt-8">

              About me<span className="text-primary">.</span>

            </h2>

            {/* GitHub link */}

            <a
              href="https://github.com/shaista-salam"
              target="_blank"
              rel="noopener noreferrer"

              className="group inline-flex
                         items-center gap-2
                         mt-10 pb-1
                         border-b border-heading
                         text-sm font-medium
                         hover:text-primary-hover
                         hover:border-primary
                         transition-colors duration-300"
            >

              Explore my GitHub

              <ArrowUpRight
                size={17}
                className="transition-transform
                           duration-300
                           group-hover:translate-x-1
                           group-hover:-translate-y-1"
              />

            </a>

          </motion.div>

          {/* RIGHT COLUMN */}

          <motion.div

            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 35
            }}

            whileInView={{
              opacity: 1,
              y: 0
            }}

            viewport={{
              once: true,
              amount: 0.15
            }}

            transition={{
              duration: 0.8,
              delay: 0.15,
              ease: 'easeOut'
            }}

          >

            {/* Introduction */}

            <p className="text-2xl sm:text-3xl
                          lg:text-[34px]
                          font-medium
                          leading-[1.3]
                          tracking-[-0.045em]
                          text-heading">

              I'm Shaista Salam, a Computer Science
              and Engineering student at Jain University,
              Kochi, graduating in 2028.

            </p>

            {/* Description */}

            <div className="mt-8 space-y-6
                            text-base lg:text-lg
                            text-muted
                            tracking-[-0.02em]
                            leading-relaxed">

              <p>

                My primary focus is full-stack web
                development. I enjoy building applications
                from the ground up, from designing
                intuitive interfaces to developing
                backend systems and managing databases.

              </p>

              <p>

                Through projects like

                <span className="text-heading font-medium">
                  {' '}Roomly{' '}
                </span>

                and my ongoing work on

                <span className="text-heading font-medium">
                  {' '}HydroCare
                </span>,

                I'm exploring how software and connected
                devices can address everyday problems.

              </p>

              <p>

                Beyond development, I'm strengthening my
                problem-solving skills through data structures
                and algorithms, exploring artificial
                intelligence and discovering what it takes
                to build a technology business.

              </p>

            </div>

            {/* Personal information */}

            <div className="mt-12 border-t border-border">

              {personalDetails.map((detail) => (

                <div

                  key={detail.label}

                  className="group grid
                             grid-cols-1 sm:grid-cols-[1fr_2fr]
                             gap-2 sm:gap-8
                             py-5 border-b border-border"

                >

                  <span className="font-code
                                   text-[11px]
                                   uppercase
                                   tracking-[0.12em]
                                   text-muted
                                   self-center">

                    {detail.label}

                  </span>

                  <span className="text-heading
                                   text-sm sm:text-base
                                   font-medium
                                   tracking-[-0.02em]
                                   transition-transform
                                   duration-300
                                   motion-safe:group-hover:translate-x-1">

                    {detail.value}

                  </span>

                </div>

              ))}

            </div>

          </motion.div>

        </div>

      </div>

    </section>

  )
}

export default About