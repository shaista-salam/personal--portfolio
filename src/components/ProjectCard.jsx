import {
  motion,
  useReducedMotion
} from 'motion/react'

import { ArrowUpRight } from 'lucide-react'

function ProjectCard({ project, index }) {

  const reduceMotion = useReducedMotion()

  const Preview = project.website ? 'a' : 'div'

  return (

    <motion.article

      initial={
  reduceMotion
    ? false
    : { opacity: 0, y: 30 }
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
  duration: reduceMotion ? 0 : 0.7,
  delay: reduceMotion ? 0 : index * 0.12,
  ease: [0.22, 1, 0.36, 1]
}}

      className="group flex flex-col"

    >

      {/* Project preview */}

      <Preview

        href={project.website || undefined}

        target={project.website ? '_blank' : undefined}

        rel={project.website ? 'noopener noreferrer' : undefined}

        className="relative overflow-hidden
                   aspect-[16/10]
                   flex items-center
                   justify-center"

        style={{
          backgroundColor: project.background
        }}

      >

        {project.image ? (

          <img

            src={project.image}

            alt={`${project.title} preview`}

            loading="lazy"

            className="w-full h-full
                       object-cover
                       transition-transform
                       duration-700 ease-out
                       motion-safe:group-hover:scale-105"

          />

        ) : (

          <div

            className="relative w-full h-full
                       flex flex-col items-center
                       justify-center"

            style={{
              color: project.accent
            }}

          >

            {/* Background monogram */}

            <span

              aria-hidden="true"

              className="absolute font-heading
                          font-bold text-[28vw]
                          md:text-[15vw]
                          leading-none
                          tracking-[-0.1em]
                          opacity-[0.07]
                          select-none
                          pointer-events-none
                          transition-all
                          duration-700 ease-out
                          group-hover:opacity-[0.11]
                          motion-safe:group-hover:scale-105"

            >

              {project.abbreviation}

            </span>

            {/* Project category */}

            <span className="relative font-code
                             uppercase text-[10px]
                             tracking-[0.2em]
                             mb-3">

              {project.category}

            </span>

            {/* Project title */}

            <span className="relative font-heading
           font-bold text-3xl
           sm:text-4xl lg:text-5xl
           tracking-[-0.065em]
           text-center px-4
           transition-transform
           duration-500 ease-out
           motion-safe:group-hover:-translate-y-1
           motion-safe:group-hover:scale-[1.02]">

              {project.title}

            </span>

          </div>

        )}

        {/* Project number */}

        <span className="absolute top-5 left-5
                         font-code text-xs
                         text-heading">

          / {project.id}

        </span>

      </Preview>

      {/* Project information */}

      <div className="flex flex-col flex-1 pt-6">

        {/* Project heading */}

        <h3 className="font-heading font-semibold
                       text-2xl lg:text-3xl
                       tracking-[-0.045em]">

          {project.title}

        </h3>

        {/* Description */}

        <p className="text-muted text-sm
                      lg:text-base leading-relaxed
                      tracking-[-0.015em]
                      mt-3 max-w-[540px]">

          {project.description}

        </p>

        {/* Technology tags */}

        {project.technologies.length > 0 && (

          <div className="flex flex-wrap gap-2 mt-5">

            {project.technologies.map((tech) => (

              <span

                key={tech}

                className="font-code text-[11px]
                           border border-border
                           px-3 py-1.5
                           rounded-full text-muted"

              >

                {tech}

              </span>

            ))}

          </div>

        )}

        {/* Project website */}

        <div className="mt-auto pt-6">

          <div className="border-t border-border pt-5">

            {project.website ? (

              <a

                href={project.website}

                target="_blank"

                rel="noopener noreferrer"

                className="group/link inline-flex
                           items-center gap-2
                           text-sm font-medium
                           hover:text-primary-hover
                           transition-colors duration-300"

              >

                Visit Website

                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform
                            duration-300 ease-out
                            motion-safe:group-hover/link:translate-x-1
                            motion-safe:group-hover/link:-translate-y-1
                            motion-safe:group-focus-visible/link:translate-x-1
                            motion-safe:group-focus-visible/link:-translate-y-1"
/>

              </a>

            ) : (

              <span className="inline-flex items-center gap-2
                               font-code text-xs uppercase
                               tracking-wider text-muted">

                <span className="w-2 h-2 rounded-full
                                 bg-primary" />

                Coming Soon

              </span>

            )}

          </div>

        </div>

      </div>

    </motion.article>

  )
}

export default ProjectCard