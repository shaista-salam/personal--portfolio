import { useEffect, useState } from 'react'

import {
  motion,
  AnimatePresence,
  useReducedMotion
} from 'motion/react'

import {
  ArrowUpRight,
  Menu,
  X
} from 'lucide-react'

import Logo from './Logo.jsx'

const navLinks = [

  { name: 'About', href: '#about' },

  { name: 'Skills', href: '#skills' },

  { name: 'Work', href: '#work' },

  { name: 'Services', href: '#services' }

]

function Navbar() {

  const [isScrolled, setIsScrolled] = useState(false)

  const [isOpen, setIsOpen] = useState(false)

  const [activeSection, setActiveSection] =
    useState('home')

  const reduceMotion = useReducedMotion()

  // Detect scrolling and active section

  // Optimized scroll detection and active section tracking

useEffect(() => {

  const sectionIds = [
    'home',
    'about',
    'skills',
    'work',
    'services',
    'contact'
  ]

  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean)

  let sectionPositions = []
  let pageHeight = 0
  let frameId = null

  let previousScrolled = null
  let previousSection = null

  // Calculate section positions only when layout changes

  function updatePositions() {

    sectionPositions = sections.map((section) => {

      let top = 0
      let element = section

      while (element) {
        top += element.offsetTop
        element = element.offsetParent
      }

      return {
        id: section.id,
        top
      }

    })

    pageHeight = document.documentElement.scrollHeight

    updateScroll()

  }

  // Update navbar only when necessary

  function updateScroll() {

    const scrollY = window.scrollY

    const scrolled = scrollY > 100

    if (scrolled !== previousScrolled) {

      previousScrolled = scrolled

      setIsScrolled(scrolled)

    }

    let current = 'home'

    for (let i = sectionPositions.length - 1; i >= 0; i--) {

      if (scrollY + 140 >= sectionPositions[i].top) {

        current = sectionPositions[i].id

        break

      }

    }

    const reachedBottom =
      window.innerHeight + scrollY >= pageHeight - 5

    if (reachedBottom) {

      current = 'contact'

    }

    if (current !== previousSection) {

      previousSection = current

      setActiveSection(current)

    }

  }

  // Synchronize scroll updates with browser frames

  function handleScroll() {

    if (frameId !== null) return

    frameId = window.requestAnimationFrame(() => {

      updateScroll()

      frameId = null

    })

  }

  // Monitor layout changes, including skill accordions

  const resizeObserver = new ResizeObserver(() => {

    updatePositions()

  })

  sections.forEach((section) => {

    resizeObserver.observe(section)

  })

  resizeObserver.observe(document.body)

  updatePositions()

  window.addEventListener('scroll', handleScroll, {
    passive: true
  })

  window.addEventListener('resize', updatePositions)

  return () => {

    window.removeEventListener('scroll', handleScroll)

    window.removeEventListener('resize', updatePositions)

    resizeObserver.disconnect()

    if (frameId !== null) {

      window.cancelAnimationFrame(frameId)

    }

  }

}, [])

  // Close mobile menu using Escape

  useEffect(() => {

    function handleEscape(event) {

      if (event.key === 'Escape') {
        setIsOpen(false)
      }

    }

    window.addEventListener('keydown', handleEscape)

    return () => {

      window.removeEventListener('keydown', handleEscape)

    }

  }, [])

  return (

    <motion.header

      initial={{
        opacity: 0,
        y: reduceMotion ? 0 : -20
      }}

      animate={{
        opacity: 1,
        y: 0
      }}

      transition={{
        duration: 0.6
      }}

      className="fixed top-0 left-0
                 w-full z-50
                 pointer-events-none"

    >

      {/* Main navigation container */}

      <div

        className={`mx-auto pointer-events-auto
          transition-all duration-500
          ease-[cubic-bezier(0.22,1,0.36,1)]

          ${isScrolled

            ? `mt-4 w-[92%] max-w-[900px]
               rounded-full
               bg-background/85
               backdrop-blur-xl
               border border-black/10
               shadow-[0_8px_35px_rgba(0,0,0,0.09)]`

            : `mt-0 w-full max-w-[100%]
               rounded-none
               bg-background
               border border-transparent
               border-b-border`
          }`}

      >

        <div

          className={`mx-auto grid items-center
            grid-cols-[1fr_auto]
            lg:grid-cols-[1fr_auto_1fr]
            transition-all duration-500

            ${isScrolled

              ? 'h-[64px] px-4 sm:px-6'

              : `max-w-[1440px]
                 h-[76px]
                 px-5 sm:px-8 lg:px-14`
            }`}

        >

          {/* Logo */}

          <div
            className="justify-self-start"
            onClick={() => setIsOpen(false)}
          >

            <Logo compact={isScrolled} />

          </div>

          {/* Desktop navigation */}

          <nav

            aria-label="Main navigation"

            className={`hidden lg:flex
              items-center
              transition-all duration-500

              ${isScrolled
                ? 'gap-7'
                : 'gap-10'
              }`}

          >

            {navLinks.map((link) => {

              const isActive =
                activeSection === link.href.slice(1)

              return (

                <a

                  key={link.name}

                  href={link.href}

                  aria-current={
                    isActive ? 'location' : undefined
                  }

                  className={`group relative
                    text-sm font-medium
                    py-2 whitespace-nowrap
                    transition-colors duration-300

                    ${isActive
                      ? 'text-heading'
                      : 'text-muted hover:text-heading'
                    }`}

                >

                  {link.name}

                  {/* Animated underline */}

                  <span

                    className={`absolute bottom-0
                      left-0 h-[2px] w-full
                      bg-primary origin-left
                      transition-transform duration-300

                      ${isActive
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
                      }`}

                  />

                </a>

              )

            })}

          </nav>

          {/* Contact button */}

          <div className="flex items-center
                          gap-3 justify-self-end">

            <a

              href="#contact"

              onClick={() => setIsOpen(false)}

              className={`group flex items-center
                gap-2 text-white text-sm
                font-medium whitespace-nowrap
                transition-all duration-500
                hover:bg-primary-hover

                ${activeSection === 'contact'
                  ? 'bg-primary-hover'
                  : 'bg-heading'
                }

                ${isScrolled
                  ? 'px-5 py-2.5 rounded-full'
                  : 'px-5 py-3 rounded-[2px]'
                }`}

            >

              Let's talk

              <ArrowUpRight

                size={16}

                className="transition-transform
                           duration-300
                           group-hover:translate-x-0.5
                           group-hover:-translate-y-0.5"

              />

            </a>

            {/* Mobile menu button */}

            <button

              type="button"

              onClick={() => setIsOpen(!isOpen)}

              aria-label={
                isOpen ? 'Close menu' : 'Open menu'
              }

              aria-expanded={isOpen}

              aria-controls="mobile-navigation"

              className="lg:hidden flex
                         items-center justify-center
                         w-9 h-10"

            >

              {isOpen
                ? <X size={23} />
                : <Menu size={23} />
              }

            </button>

          </div>

        </div>

      </div>

      {/* Mobile navigation */}

      <AnimatePresence>

        {isOpen && (

          <motion.nav

            id="mobile-navigation"

            aria-label="Mobile navigation"

            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : -15
            }}

            animate={{
              opacity: 1,
              y: 0
            }}

            exit={{
              opacity: 0,
              y: reduceMotion ? 0 : -15
            }}

            transition={{
              duration: reduceMotion ? 0 : 0.25
            }}

            className="lg:hidden pointer-events-auto
                       mx-auto mt-3 w-[92%]
                       max-w-[900px]
                       bg-background/95 backdrop-blur-xl
                       border border-black/10
                       rounded-2xl shadow-lg
                       px-5 py-3"

          >

            {navLinks.map((link) => (

              <a

                key={link.name}

                href={link.href}

                onClick={() => setIsOpen(false)}

                className={`block py-4
                  border-b last:border-b-0
                  border-border text-sm font-medium
                  transition-colors duration-300

                  ${activeSection === link.href.slice(1)
                    ? 'text-primary-hover'
                    : 'text-heading'
                  }`}

              >

                {link.name}

              </a>

            ))}

          </motion.nav>

        )}

      </AnimatePresence>

    </motion.header>

  )
}

export default Navbar