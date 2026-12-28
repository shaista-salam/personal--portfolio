import {
  motion,
  useReducedMotion
} from 'motion/react'

import { ArrowUpRight } from 'lucide-react'

import SectionLabel from '../components/SectionLabel'
import SectionHeading from '../components/SectionHeading'
import services from '../data/services'

function Services() {

  const reduceMotion = useReducedMotion()

  return (

    <section
      id="services"
      className="border-t border-border"
    >

      <div className="max-w-[1440px] mx-auto
                      px-5 sm:px-8 lg:px-14
                      py-14 lg:py-[72px]">

        {/* Section heading */}

        <div>

          <SectionLabel
            number="04"
            title="Services"
          />

          <div className="flex flex-wrap
                          items-end justify-between
                          gap-5 mt-5">

            <SectionHeading>
                What I Do
            </SectionHeading>

            <a
              href="#contact"

              className="group inline-flex
                         items-center gap-2
                         text-sm font-medium
                         border-b border-heading
                         pb-1 hover:text-primary-hover
                         hover:border-primary
                         transition-colors duration-300"
            >

              Discuss a project

              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300
                            motion-safe:group-hover:translate-x-1
                            motion-safe:group-hover:-translate-y-1
                            motion-safe:group-focus-visible:translate-x-1
                            motion-safe:group-focus-visible:-translate-y-1"
              />

            </a>

          </div>

        </div>

        {/* Services grid */}

        <div className="grid grid-cols-1
                lg:grid-cols-3
                mt-10 lg:mt-12
                border-t border-l border-border">

          {services.map((service, index) => {

            const Icon = service.icon

            return (

              <motion.article

                key={service.id}

                initial={
  reduceMotion
    ? false
    : { opacity: 0, y: 25 }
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
  duration: reduceMotion ? 0 : 0.65,
  delay: reduceMotion ? 0 : index * 0.1,
  ease: [0.22, 1, 0.36, 1]
}}

                className="group relative
                           border-r border-b border-border
                           p-6 sm:p-8 lg:p-10
                           hover:bg-surface
                           transition-colors duration-300"

              >

                {/* Icon and number */}

                <div className="flex items-center
                                justify-between">

                  <Icon

                    size={30}

                    strokeWidth={1.5}

                    className="text-heading
                               group-hover:text-primary
                               transition-all duration-300
                               motion-safe:group-hover:-translate-y-1"

                  />

                  <span
                    className="font-code text-xs
                               text-muted
                               group-hover:text-primary-hover
                               transition-colors duration-300"
            >
                            / {service.id}
                </span>

                </div>

                {/* Service title */}

                <h3
  className="font-heading
             text-xl sm:text-2xl
             font-semibold
             tracking-[-0.045em]
             mt-7
             text-heading
             group-hover:text-primary-hover
             transition-colors duration-300"
>
  {service.title}
</h3>

                {/* Description */}

                <p className="text-muted
                              text-sm lg:text-base
                              leading-relaxed
                              tracking-[-0.015em]
                              mt-3 max-w-[480px]">

                  {service.description}

                </p>

                {/* Animated bottom border */}

                <span

                  aria-hidden="true"

                  className="absolute bottom-0 left-0
                             w-full h-[2px]
                             bg-primary
                             origin-left scale-x-0
                             group-hover:scale-x-100
                             transition-transform
                             duration-500 ease-out"

                />

              </motion.article>

            )

          })}

        </div>

      </div>

    </section>

  )
}

export default Services