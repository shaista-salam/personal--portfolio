function App() {
  return (
    <main className="min-h-screen flex flex-col
                     items-center justify-center
                     bg-background px-6">

      <p className="text-primary text-sm
                    tracking-[0.3em] uppercase mb-6">
        Full-Stack Developer
      </p>

      <h1 className="text-5xl md:text-8xl
                     font-bold text-heading
                     tracking-tight text-center">
        Shaista Salam
        <span className="text-primary">.</span>
      </h1>

      <p className="text-muted text-lg mt-6 text-center">
        Building my personal portfolio from scratch.
      </p>

      <button
        className="mt-8 bg-primary text-white
                   px-8 py-3 rounded-full
                   hover:bg-primary-hover
                   hover:-translate-y-1
                   transition-all duration-300"
      >
        View My Work
      </button>

    </main>
  )
}

export default App