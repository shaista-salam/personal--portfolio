import { useState, useEffect } from 'react'

import {
  motion,
  useReducedMotion
} from 'motion/react'

import {
  ArrowUpRight,
  Menu,
  X
} from 'lucide-react'

import Logo from './logo.jsx'

const navLinks = [
  { name: 'Work', href: '#work' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Services', href: '#services' },
]

function Navbar() {

  const [isOpen, setIsOpen] = useState(false)

  const reduceMotion = useReducedMotion()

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

      className="fixed top-0 left-0 w-full
                 z-50 bg-background/95
                 backdrop-blur-md
                 border-b border-border"
    >

      <div className="max-w-[1440px] mx-auto
                      px-5 sm:px-8 lg:px-14
                      h-[76px]
                      grid items-center
                      grid-cols-[1fr_auto]
                      lg:grid-cols-[1fr_auto_1fr]">

        {/* Logo */}

        <div
          className="justify-self-start"
          onClick={() => setIsOpen(false)}
        >
          <Logo />
        </div>

        {/* Desktop navigation */}

        <nav
          aria-label="Main navigation"
          className="hidden lg:flex
                     items-center gap-10"
        >

          {navLinks.map((link) => (

            <a
              key={link.name}
              href={link.href}

              className="group relative
                         text-sm font-medium
                         text-muted
                         hover:text-heading
                         transition-colors duration-300"
            >

              {link.name}

              <span className="absolute -bottom-1
                               left-0 h-[1.5px]
                               w-full bg-primary
                               origin-left scale-x-0
                               group-hover:scale-x-100
                               transition-transform
                               duration-300"
              />

            </a>

          ))}

        </nav>

        {/* Contact button */}

        <div className="flex items-center
                        gap-4 justify-self-end">

          <a
            href="#contact"

            onClick={() => setIsOpen(false)}

            className="group flex items-center
                       gap-3 bg-heading
                       text-white text-sm
                       font-medium px-5 py-3
                       rounded-[2px]
                       hover:bg-primary-hover
                       transition-colors duration-300"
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

            className="lg:hidden flex
                       items-center justify-center
                       w-10 h-10"
          >

            {isOpen
              ? <X size={24} />
              : <Menu size={24} />
            }

          </button>

        </div>

      </div>

      {/* Mobile navigation */}

      {isOpen && (

        <motion.nav

          aria-label="Mobile navigation"

          initial={{ opacity: 0 }}

          animate={{ opacity: 1 }}

          transition={{ duration: 0.25 }}

          className="lg:hidden
                     border-t border-border
                     bg-background px-5 py-4"
        >

          {navLinks.map((link) => (

            <a
              key={link.name}

              href={link.href}

              onClick={() => setIsOpen(false)}

              className="block py-4
                         border-b border-border
                         text-heading
                         hover:text-primary-hover
                         transition-colors duration-300"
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