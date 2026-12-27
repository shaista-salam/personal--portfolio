function Logo() {

  return (

    <a
      href="#home"
      aria-label="Shaista Salam - Home"
      className="group flex items-center gap-3"
    >

      {/* Monogram */}

      <div className="relative w-10 h-10
                      bg-heading flex
                      items-center justify-center
                      transition-colors duration-300
                      group-hover:bg-primary">

        <span className="font-heading font-bold
                         text-white text-base
                         tracking-[-0.1em]">

          SS

        </span>

        <span className="absolute bottom-1 right-1
                         w-1.5 h-1.5 bg-primary
                         group-hover:bg-heading
                         transition-colors duration-300"
        />

      </div>

      {/* Branding */}

      <span className="hidden sm:block
                       font-code text-[11px]
                       tracking-[0.18em]
                       uppercase text-muted">

        Portfolio

      </span>

    </a>

  )
}

export default Logo