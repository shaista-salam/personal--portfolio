import {
  motion,
  useReducedMotion
} from 'motion/react'

import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import SectionLabel from '../components/SectionLabel'

const personalDetails = [

  {
    label: 'Based in',
    value: 'Kochi, Kerala, India'
  },

  {
    label: 'Education',
    value: 'B.Tech in CSE'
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

  const reveal = (delay = 0) => ({

  initial: reduceMotion
    ? false
    : { opacity: 0, y: 18 },

  whileInView: {
    opacity: 1,
    y: 0
  },

  viewport: {
    once: true,
    amount: 0.15
  },

  transition: {
    duration: reduceMotion ? 0 : 0.65,
    delay: reduceMotion ? 0 : delay,
    ease: [0.22, 1, 0.36, 1]
  }

})

  return (

    <section
      id="about"
      className="border-t border-border"
    >

      <div className="max-w-[1440px] mx-auto
                      px-5 sm:px-8 lg:px-14
                      py-14 lg:py-[72px]">

        {/* Section label */}

        <SectionLabel
          number="01"
          title="About"
        />

        {/* Main layout */}

        <div className="grid grid-cols-1
                        lg:grid-cols-[0.85fr_1.15fr]
                        gap-12 lg:gap-24
                        mt-5">

          {/* LEFT COLUMN */}

          <div>

            {/* Heading */}

            <SectionHeading>
              About me
            </SectionHeading>

            {/* Personal details */}

<dl className="mt-9 border-t border-border">

  {personalDetails.map((detail, index) => (

    <motion.div

      key={detail.label}

      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 12 }
      }

      whileInView={{
        opacity: 1,
        y: 0
      }}

      viewport={{
        once: true,
        amount: 0.2
      }}

      transition={{
        duration: reduceMotion ? 0 : 0.5,
        delay: reduceMotion ? 0 : index * 0.07,
        ease: [0.22, 1, 0.36, 1]
      }}

      className="group grid
                 grid-cols-[0.85fr_1.15fr]
                 items-center
                 gap-3 py-4
                 border-b border-border"

    >

      <dt className="font-code
                     text-[10px] sm:text-[11px]
                     uppercase tracking-[0.1em]
                     text-muted">

        {detail.label}

      </dt>

      <dd className="text-heading
                     text-sm
                     font-medium
                     tracking-[-0.02em]
                     transition-colors duration-300
                     group-hover:text-primary-hover">

        {detail.value}

      </dd>

    </motion.div>

  ))}

</dl>

            {/* GitHub link */}

<a

  href="https://github.com/shaista-salam"

  target="_blank"

  rel="noopener noreferrer"

  className="group relative inline-flex
             items-center gap-2
             mt-7 pb-1
             text-sm font-medium
             text-heading
             hover:text-primary-hover
             focus-visible:text-primary-hover
             transition-colors duration-300"

>

  Explore my GitHub

  <ArrowUpRight

    size={17}

    aria-hidden="true"

    className="transition-transform duration-300
               motion-safe:group-hover:translate-x-1
               motion-safe:group-hover:-translate-y-1
               motion-safe:group-focus-visible:translate-x-1
               motion-safe:group-focus-visible:-translate-y-1"

  />

  {/* Default underline */}

  <span
    aria-hidden="true"
    className="absolute bottom-0 left-0
               w-full h-px bg-heading"
  />

  {/* Animated underline */}

  <span
    aria-hidden="true"
    className="absolute bottom-0 left-0
               w-full h-[2px] bg-primary
               origin-left scale-x-0
               group-hover:scale-x-100
               group-focus-visible:scale-x-100
               motion-safe:transition-transform
               duration-300 ease-out"
  />

</a>

          </div>

          {/* RIGHT COLUMN */}

<div className="flex flex-col justify-center">

  {/* Main introduction */}

  <motion.p

    {...reveal(0)}

    className="font-heading
               text-2xl sm:text-3xl
               lg:text-[32px]
               font-medium
               leading-[1.25]
               tracking-[-0.045em]
               text-heading"

  >

    I enjoy understanding how things work
    and turning ideas into software that
    people can actually use.

  </motion.p>

  {/* Biography */}

  <div className="mt-7 space-y-5
                  text-base lg:text-[17px]
                  text-muted
                  tracking-[-0.015em]
                  leading-relaxed">

    <motion.p {...reveal(0.08)}>

      My primary focus is full-stack web
      development. I enjoy working across
      the entire application, from designing
      responsive interfaces to developing
      backend systems and managing databases.

    </motion.p>

    <motion.p {...reveal(0.16)}>

      I'm currently working on{' '}

      <span className="text-heading font-medium">
        Student Marketplace
      </span>, a platform for college students
      to buy and sell items, and{' '}

      <span className="text-heading font-medium">
        HydroCare
      </span>, an IoT-based water management project.

    </motion.p>

    <motion.p {...reveal(0.24)}>

      Alongside development, I'm strengthening
      my problem-solving skills through data
      structures and algorithms while exploring
      artificial intelligence and machine learning.

    </motion.p>

    <motion.p {...reveal(0.32)}>

      My long-term goal is to grow as a software
      engineer, build products that solve practical
      problems and eventually establish my own
      technology business.

    </motion.p>

  </div>

</div>

        </div>

      </div>

    </section>

  )
}

export default About