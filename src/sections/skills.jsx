import { useState } from 'react'

import {
  motion,
  AnimatePresence,
  useReducedMotion
} from 'motion/react'

import { Plus } from 'lucide-react'
import SectionLabel from '../components/SectionLabel'
import SectionHeading from '../components/SectionHeading'
import skills from '../data/skills'

function Skills() {

  const [activeSkill, setActiveSkill] = useState(null)

  const reduceMotion = useReducedMotion()

  function toggleSkill(id) {

    setActiveSkill((current) =>
      current === id ? null : id
    )

  }

  return (

    <section
      id="skills"
      className="border-t border-border"
    >

      <div className="max-w-[1440px] mx-auto
                      px-5 sm:px-8 lg:px-14
                      py-14 lg:py-[72px]">

        {/* Section heading */}

<div>

  <SectionLabel
    number="02"
    title="Skills"
  />

  <SectionHeading className="mt-5">
    Skills & Expertise
  </SectionHeading>

</div>

        {/* Skills list */}

        <div className="mt-8 lg:mt-10
                        border-t border-border">

          {skills.map((skill, index) => {

            const isOpen = activeSkill === skill.id

            return (

              <motion.div

  key={skill.id}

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
    amount: 0.1
  }}

  transition={{
    duration: reduceMotion ? 0 : 0.5,
    delay: reduceMotion ? 0 : index * 0.06,
    ease: [0.22, 1, 0.36, 1]
  }}

  className="border-b border-border"

>

                {/* Category heading */}

                <h3>

                  <button

                    type="button"

                    onClick={() => toggleSkill(skill.id)}

                    aria-expanded={isOpen}

                    aria-controls={`skill-${skill.id}`}

                    className="group w-full
                               flex items-center
                               justify-between
                               gap-4 py-4
                               text-left"

                  >

                    <span className="flex items-center
                                     gap-4 sm:gap-7">

                      {/* Category number */}

                      <span className="font-code
                                       text-[11px]
                                       text-muted">

                        {skill.id}

                      </span>

                      {/* Category title */}

                      <span
                        className={`font-heading
                          text-lg sm:text-xl
                          lg:text-2xl
                          font-medium
                          tracking-[-0.035em]
                          transition-colors
                          duration-300
                          group-hover:text-primary-hover
                          ${isOpen
                            ? 'text-primary-hover'
                            : 'text-heading'
                          }`}
                      >

                        {skill.title}

                      </span>

                    </span>

                    {/* Expand icon */}

                    <motion.span

                      animate={{
                        rotate: isOpen ? 45 : 0
                      }}

                      transition={{
                        duration: reduceMotion ? 0 : 0.3
                      }}

                      className={`shrink-0
                        transition-colors duration-300
                        group-hover:text-primary
                        ${isOpen
                          ? 'text-primary'
                          : 'text-heading'
                        }`}

                    >

                      <Plus
                        size={22}
                        strokeWidth={1.5}
                      />

                    </motion.span>

                  </button>

                </h3>

                {/* Expandable content */}

                <div id={`skill-${skill.id}`}>

                  <AnimatePresence initial={false}>

                    {isOpen && (

                      <motion.div

                        initial={{
                          height: 0,
                          opacity: 0
                        }}

                        animate={{
                          height: 'auto',
                          opacity: 1
                        }}

                        exit={{
                          height: 0,
                          opacity: 0
                        }}

                        transition={{
                          duration: reduceMotion ? 0 : 0.4,
                          ease: [0.22, 1, 0.36, 1]
                        }}

                        className="overflow-hidden"

                      >

                        <div className="pb-6 pl-0 sm:pl-10">

                          {/* Description */}

                          <p className="font-body
                                        text-muted
                                        text-sm
                                        mb-4">

                            {skill.description}

                          </p>

                          {/* Technology badges */}

<div className="flex flex-wrap gap-2.5">

  {skill.technologies.map((tech, techIndex) => {

    const Icon = tech.icon

    return (

      <motion.div

        key={tech.name}

        initial={
          reduceMotion
            ? false
            : { opacity: 0, y: 8 }
        }

        animate={{
          opacity: 1,
          y: 0
        }}

        transition={{
          duration: reduceMotion ? 0 : 0.35,
          delay: reduceMotion
            ? 0
            : 0.08 + techIndex * 0.04,
          ease: [0.22, 1, 0.36, 1]
        }}

      >

        <div
          className="group/badge
                     flex items-center gap-2
                     border border-border
                     rounded-full
                     px-4 py-2
                     hover:border-heading
                     hover:bg-heading
                     hover:text-white
                     transition-all duration-300
                     motion-safe:hover:-translate-y-0.5"
        >

          <Icon
            size={18}
            aria-hidden="true"
            className="transition-transform
                       duration-300
                       motion-safe:group-hover/badge:scale-110"
          />

          <span className="font-body
                           text-[13px]
                           font-medium">

            {tech.name}

          </span>

        </div>

      </motion.div>

    )

  })}

</div>

                        </div>

                      </motion.div>

                    )}

                  </AnimatePresence>

                </div>

              </motion.div>

            )

          })}

        </div>

      </div>

    </section>

  )
}

export default Skills