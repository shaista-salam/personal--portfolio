function Logo({ compact = false }) {

  return (

    <a
      href="#home"
      aria-label="Shaista Salam - Home"
      className="group flex items-center gap-3"
    >

      {/* Monogram */}

      <div
        className={`relative bg-heading flex
          items-center justify-center
          transition-all duration-500
          group-hover:bg-primary

          ${compact
            ? 'w-9 h-9 rounded-full'
            : 'w-10 h-10 rounded-none'
          }`}
      >

        <span className="font-heading font-bold
                         text-white text-base
                         tracking-[-0.1em]">

          SS

        </span>

        <span
          className={`absolute w-1.5 h-1.5
            bg-primary group-hover:bg-heading
            transition-all duration-500

            ${compact
              ? 'bottom-1 right-1 rounded-full'
              : 'bottom-1 right-1 rounded-none'
            }`}
        />

      </div>

      {/* Portfolio text */}

      <span
        className={`hidden sm:block
          font-code text-[11px]
          tracking-[0.18em] uppercase
          text-muted overflow-hidden
          whitespace-nowrap
          transition-all duration-500

          ${compact
            ? 'max-w-0 opacity-0'
            : 'max-w-[120px] opacity-100'
          }`}
      >

        Portfolio

      </span>

    </a>

  )
}

export default Logo