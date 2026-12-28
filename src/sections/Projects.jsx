import {
  motion,
  useReducedMotion
} from 'motion/react'

import SectionLabel from '../components/SectionLabel'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'

import projects from '../data/projects'

function Projects() {

  const reduceMotion = useReducedMotion()

  return (

    <section
      id="work"
      className="border-t border-border"
    >

      <div className="max-w-[1440px]
                      mx-auto px-5 sm:px-8 lg:px-14
                      py-14 lg:py-[72px]">

        {/* Section heading */}

        <motion.div

          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 25
          }}

          whileInView={{
            opacity: 1,
            y: 0
          }}

          viewport={{ once: true }}

          transition={{
            duration: 0.6
          }}

        >

          <SectionLabel
            number="03"
            title="Projects"
          />

          <div className="flex flex-wrap
                          items-end justify-between
                          gap-5 mt-5">

            <h2 className="font-heading font-bold
                           text-4xl sm:text-5xl
                           lg:text-6xl
                           tracking-[-0.065em]
                           leading-[1]">

              Selected Work
              <span className="text-primary">.</span>

            </h2>

            {/* GitHub profile */}

            <a

              href="https://github.com/shaista-salam"

              target="_blank"

              rel="noopener noreferrer"

              className="text-sm font-medium
                         border-b border-heading
                         pb-1 hover:text-primary-hover
                         hover:border-primary
                         transition-colors duration-300"

            >

              View GitHub ↗

            </a>

          </div>

        </motion.div>

        {/* Project grid */}

        <div className="grid grid-cols-1
                        md:grid-cols-2
                        gap-x-8 lg:gap-x-10
                        gap-y-14 mt-10 lg:mt-12">

          {projects.map((project, index) => (

            <ProjectCard

              key={project.id}

              project={project}

              index={index}

            />

          ))}

        </div>

      </div>

    </section>

  )
}

export default Projects