import { ArrowUp } from 'lucide-react'

function Footer() {

  const currentYear = new Date().getFullYear()

  return (

    <footer
      className="bg-background border-t border-border"
    >

      <div className="max-w-[1440px] mx-auto
                      px-5 sm:px-8 lg:px-14
                      py-8 lg:py-10">

        <div className="flex flex-col
                        md:flex-row
                        items-center justify-between
                        gap-7">

          {/* Personal branding */}

          <a

            href="#home"

            className="group flex items-center gap-3"

            aria-label="Shaista Salam - Home"

          >

            <div className="relative w-9 h-9
                            bg-heading flex
                            items-center justify-center
                            transition-colors duration-300
                            group-hover:bg-primary">

              <span className="font-heading font-bold
                               text-white text-sm
                               tracking-[-0.1em]">

                SS

              </span>

              <span className="absolute bottom-1 right-1
                               w-1.5 h-1.5 bg-primary
                               group-hover:bg-heading
                               transition-colors duration-300"
              />

            </div>

            <span className="font-heading
                             text-base font-semibold
                             tracking-tight">

              Shaista Salam

            </span>

          </a>

          {/* Copyright */}

          <div className="text-center">

            <p className="font-body text-sm
                          text-muted">

              © {currentYear} Shaista Salam.
              All rights reserved.

            </p>

            <p className="font-code text-[10px]
                          uppercase tracking-[0.12em]
                          text-muted mt-2">

              Designed & Developed by Shaista Salam

            </p>

          </div>

          {/* Back to top */}

          <a

            href="#home"

            className="group flex items-center
                       gap-3 text-sm
                       font-medium text-heading
                       hover:text-primary-hover
                       transition-colors duration-300"

          >

            Back to top

            <span className="flex items-center
                             justify-center
                             w-10 h-10 rounded-full
                             border border-border
                             group-hover:bg-heading
                             group-hover:border-heading
                             group-hover:text-white
                             transition-all duration-300">

              <ArrowUp

                size={17}

                strokeWidth={1.8}

                className="transition-transform
                           duration-300
                           motion-safe:group-hover:-translate-y-1"

              />

            </span>

          </a>

        </div>

      </div>

    </footer>

  )
}

export default Footer