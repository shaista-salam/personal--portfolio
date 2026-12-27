import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

import {
  ArrowUpRight,
  Menu,
  X
} from 'lucide-react'

import Logo from './Logo'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Work', href: '#work' },
]

function Navbar() {

  const [isOpen, setIsOpen] = useState(false)

  const [activeSection, setActiveSection] =
    useState('home')

  const [isScrolled, setIsScrolled] =
    useState(false)

  const reduceMotion = useReducedMotion()

  useEffect(() => {

    function handleScroll() {

      setIsScrolled(window.scrollY > 30)

      const sections = [
        'home',
        'about',
        'skills',
        'work',
        'contact'
      ]

      let current = 'home'

      sections.forEach((id) => {

        const section = document.getElementById(id)

        if (section &&
            section.getBoundingClientRect().top <= 150) {
          current = id
        }

      })

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2 &&
        document.getElementById('contact')
      ) {
        current = 'contact'
      }

      setActiveSection(current)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }

  }, [])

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
        y: reduceMotion ? 0 : -25
      }}

      animate={{
        opacity: 1,
        y: 0
      }}

      transition={{
        duration: 0.7
      }}

      className={`fixed top-0 left-0 w-full z-50
        transition-colors duration-300
        ${isScrolled
          ? 'bg-background/75 backdrop-blur-xl'
          : 'bg-transparent'
        }`}

    >

      <div className="max-w-[1440px] mx-auto
                      px-5 sm:px-8 lg:px-16
                      py-5 grid items-center
                      grid-cols-[1fr_auto]
                      lg:grid-cols-[1fr_auto_1fr]">

        {/* Left - Logo */}

        <div className="justify-self-start">
          <Logo />
        </div>

        {/* Centre - Desktop navigation */}

        <nav
          aria-label="Main navigation"
          className="hidden lg:flex
                     items-center gap-1
                     glass rounded-full p-1.5"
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

                className={`relative px-5 py-2.5
                  rounded-full text-sm font-medium
                  transition-colors duration-300
                  ${isActive
                    ? 'text-heading'
                    : 'text-muted hover:text-heading'
                  }`}
              >

                {isActive && (

                  <motion.span
                    layoutId="activeNav"

                    className="absolute inset-0
                               rounded-full
                               bg-white/10
                               border border-white/10"

                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : {
                            type: 'spring',
                            stiffness: 350,
                            damping: 30
                          }
                    }
                  />

                )}

                <span className="relative z-10">
                  {link.name}
                </span>

              </a>

            )
          })}

        </nav>

        {/* Right - Contact button */}

        <div className="flex items-center gap-3
                        justify-self-end">

          <a
            href="#contact"

            onClick={() => setIsOpen(false)}

            className="group flex items-center gap-2
                       px-4 sm:px-6 py-3
                       bg-heading text-background
                       rounded-full text-sm
                       font-semibold
                       transition-colors duration-300
                       hover:bg-primary-hover"
          >

            Let's Talk

            <ArrowUpRight
              size={17}
              className="transition-transform duration-300
                         motion-safe:group-hover:translate-x-0.5
                         motion-safe:group-hover:-translate-y-0.5"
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

            className="lg:hidden glass
                       w-11 h-11 rounded-full
                       flex items-center justify-center"
          >

            {isOpen
              ? <X size={21} />
              : <Menu size={21} />
            }

          </button>

        </div>

      </div>

      {/* Mobile navigation */}

      {isOpen && (

        <motion.nav

          id="mobile-navigation"

          aria-label="Mobile navigation"

          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : -10
          }}

          animate={{
            opacity: 1,
            y: 0
          }}

          transition={{ duration: 0.25 }}

          className="lg:hidden mx-5 mb-5
                     rounded-3xl p-3
                     bg-surface/95 backdrop-blur-xl
                     border border-glass-border"

        >

          {navLinks.map((link) => (

            <a
              key={link.name}

              href={link.href}

              onClick={() => setIsOpen(false)}

              className={`block px-5 py-4
                rounded-2xl text-sm font-medium
                transition-colors duration-300
                ${activeSection === link.href.slice(1)
                  ? 'bg-primary/15 text-primary-hover'
                  : 'text-muted hover:bg-white/5'
                }`}
            >

              {link.name}

            </a>

          ))}

        </motion.nav>

      )}

    </motion.header>

  )
}

export default Navbar