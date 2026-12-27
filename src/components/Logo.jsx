function Logo() {
  return (
    <a
      href="#home"
      className="group flex items-center gap-3"
      aria-label="Shaista Salam - Home"
    >
      {/* Monogram */}

      <div className="relative flex items-center
                      justify-center w-11 h-11
                      rounded-xl bg-heading
                      transition-all duration-300
                      group-hover:bg-primary">

        <span className="font-heading font-bold
                         text-xl tracking-[-0.1em]
                         text-background pr-1">
          SS
        </span>

        <span className="absolute bottom-2 right-2
                         w-1.5 h-1.5 rounded-full
                         bg-primary
                         group-hover:bg-heading
                         transition-colors duration-300">
        </span>

      </div>

      {/* Full name */}

      <span className="hidden sm:block
                       font-heading text-lg
                       font-semibold tracking-tight
                       text-heading">
        Shaista Salam
      </span>

    </a>
  )
}

export default Logo