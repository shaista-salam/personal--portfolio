function SectionLabel({ number, title }) {

  return (

    <div className="flex items-center gap-3">

      <span className="font-code text-xs
                       text-primary font-medium">

        {number}

      </span>

      <span className="w-8 h-px bg-border" />

      <span className="font-code text-xs
                       uppercase tracking-[0.18em]
                       text-muted">

        {title}

      </span>

    </div>

  )
}

export default SectionLabel