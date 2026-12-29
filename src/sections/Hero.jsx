import {
  motion,
  useReducedMotion
} from 'motion/react'

import {
  ArrowDown,
  ArrowUpRight,
  Download
} from 'lucide-react'

const resumeUrl = '/documents/Shaista-Salam-Resume.pdf'

function Hero() {

  const reduceMotion = useReducedMotion()

  return (

    <section
      id="home"

      className="min-h-[100svh]
                 flex items-center
                 pt-[100px] pb-8"
    >

      <div className="w-full max-w-[1440px]
                      mx-auto px-5 sm:px-8 lg:px-14
                      grid grid-cols-1
                      lg:grid-cols-[1.2fr_0.8fr]
                      gap-8 sm:gap-12 lg:gap-10
                      items-stretch">

        {/* LEFT SIDE */}

        <div className="flex flex-col justify-between">

          {/* Top information */}

          <motion.div

            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 15
            }}

            animate={{
              opacity: 1,
              y: 0
            }}

            transition={{
              duration: 0.6,
              delay: 0.15
            }}

            className="flex items-center
                       justify-between gap-4"
          >

            <span className="font-code
                             text-[11px] sm:text-xs
                             uppercase tracking-[0.18em]
                             text-heading">

              Full-Stack Developer

            </span>

            <span className="font-code
                             text-[11px] sm:text-xs
                             uppercase tracking-[0.15em]
                             text-muted">

              Kochi, India

            </span>

          </motion.div>

          {/* Main content */}

          <div className="mt-10 sm:mt-14 lg:mt-10 lg:pb-8">

            {/* Name */}

            <motion.h1

              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 40
              }}

              animate={{
                opacity: 1,
                y: 0
              }}

              transition={{
                duration: 0.8,
                delay: 0.25,
                ease: 'easeOut'
              }}

              className="font-heading font-bold
                         text-[clamp(4.5rem,15vw,8rem)]
                         lg:text-[clamp(5rem,min(10vw,17svh),10rem)]
                         leading-[0.88]
                         tracking-[-0.09em]
                         text-heading"
            >

              Shaista

              <br />

              Salam<span className="text-primary">.</span>

            </motion.h1>

            {/* Introduction */}

            <motion.p

              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 20
              }}

              animate={{
                opacity: 1,
                y: 0
              }}

              transition={{
                duration: 0.7,
                delay: 0.45
              }}

              className="mt-8 lg:mt-9
                         max-w-[590px]
                         text-base xl:text-lg
                         leading-relaxed
                         tracking-[-0.025em]
                         text-muted"
            >

              I'm a Computer Science and Engineering student based in Kochi, India, focused on full-stack development. 
              I build web applications using React and Node.js and enjoy solving everyday problems through software.

            </motion.p>

            {/* Action buttons */}

<motion.div

  initial={{
    opacity: 0,
    y: reduceMotion ? 0 : 20
  }}

  animate={{
    opacity: 1,
    y: 0
  }}

  transition={{
    duration: 0.65,
    delay: 0.65
  }}

  className="grid grid-cols-2
           sm:flex sm:flex-wrap
           items-center
           gap-3 sm:gap-5
           mt-7 sm:mt-8 lg:mt-9"

>

  {/* View Work */}

  <a

    href="#work"

    className="group flex items-center
           justify-center
           gap-2 sm:gap-3
           bg-heading text-white
           px-2 sm:px-7
           py-3.5 rounded-full
           font-medium
           text-[13px] sm:text-base
           hover:bg-primary-hover
           transition-all duration-300
           motion-safe:hover:-translate-y-1
           motion-safe:active:scale-[0.97]"

  >

    View work

    <ArrowDown

      size={17}

      className="transition-transform duration-300
                 motion-safe:hover:-translate-y-1
                 motion-safe:active:scale-[0.97]"

    />

  </a>

  {/* Get in touch */}

  <a

    href="#contact"

    className="group flex items-center
           justify-center
           gap-2 sm:gap-3
           border border-heading
           text-heading
           px-2 sm:px-7
           py-3.5 rounded-full
           font-medium
           text-[13px] sm:text-base
           hover:bg-heading hover:text-white
           transition-all duration-300
           motion-safe:hover:-translate-y-1
           motion-safe:active:scale-[0.97]"

  >

    Get in touch

    <ArrowUpRight

      size={17}

      className="transition-transform duration-300
                 motion-safe:group-hover:translate-x-1
                 motion-safe:group-hover:-translate-y-1"

    />

  </a>

  {/* Download CV */}

  {resumeUrl && (

    <a

      href={resumeUrl}

      download="Shaista-Salam-Resume.pdf"

      className="group relative inline-flex
           col-span-2
           justify-self-center
           items-center gap-2
           py-2 sm:ml-2
           mt-1 sm:mt-0
           text-sm font-medium
           text-heading
           hover:text-primary-hover
           transition-colors duration-300"

    >

      Download CV

      <Download

        size={17}

        strokeWidth={1.7}

        className="transition-transform duration-300
                   motion-safe:group-hover:translate-y-1"

      />

      {/* Animated underline */}

      <span

        className="absolute bottom-0 left-0
                   w-full h-px bg-heading
                   group-hover:bg-primary
                   transition-colors duration-300"

      />

      <span

        className="absolute bottom-0 left-0
                   w-full h-[2px] bg-primary
                   origin-left scale-x-0
                   group-hover:scale-x-100
                   transition-transform duration-300"

      />

    </a>

  )}

</motion.div>

          </div>

        </div>

        {/* RIGHT SIDE - EDITORIAL PHOTOGRAPH */}

        <motion.figure

  initial={{
    y: reduceMotion ? 0 : 20
  }}

  animate={{
    y: 0
  }}

  transition={{
    duration: reduceMotion ? 0 : 0.6,
    ease: 'easeOut'
  }}

  className="group relative w-full
             max-w-[520px]
             mx-auto lg:mr-0
             pr-6 lg:pr-8"
>

          {/* Offset orange background */}

          <div
            aria-hidden="true"

            className="absolute
                       right-0 top-[10%]
                       bottom-[9%]
                       w-[68%]
                       bg-primary
                       transition-transform
                       duration-700 ease-out
                       motion-safe:group-hover:translate-x-2"
          />

          {/* Photograph */}

          <div className="relative z-10
                          overflow-hidden
                          w-full
                          aspect-[4/5]
                          lg:aspect-auto
                          lg:h-[clamp(430px,72svh,680px)]">

            <img
  src="/images/Profile.jpg"

  srcSet="
  /images/Profile-480.webp 480w,
  /images/Profile-640.webp 640w,
  /images/Profile-768.webp 768w,
  /images/Profile-1024.webp 1024w,
  /images/Profile-1200.webp 1200w
"

  sizes="
    (min-width: 1024px) min(488px, calc(40vw - 93px)),
    min(496px, calc(100vw - 64px))
  "

  alt="Shaista Salam"

  width={1200}
  height={1600}

  loading="eager"
  fetchPriority="high"
  decoding="async"

  className="w-full h-full
             object-cover object-center
             transition-transform
             duration-700 ease-out
             motion-safe:group-hover:scale-[1.04]"
/>

          </div>

          {/* Editorial caption */}

          <figcaption className="relative z-10
                                 mt-4 font-code
                                 text-[10px] sm:text-[11px]
                                 uppercase tracking-[0.18em]
                                 text-muted">

            B.Tech CSE / Kochi, India

          </figcaption>

        </motion.figure>

      </div>

    </section>

  )
}

export default Hero