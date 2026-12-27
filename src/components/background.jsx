function Background() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden
                 pointer-events-none bg-background"
    >
      {/* Top right blue glow */}

      <div className="absolute -top-[20%] -right-[10%]
                      w-[800px] h-[800px]
                      rounded-full bg-primary/15
                      blur-[160px]"
      />

      {/* Bottom left blue glow */}

      <div className="absolute -bottom-[25%] -left-[15%]
                      w-[700px] h-[700px]
                      rounded-full bg-blue-700/10
                      blur-[150px]"
      />

      {/* Background grid */}

      <div className="absolute inset-0 background-grid" />

    </div>
  )
}

export default Background