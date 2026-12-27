import Navbar from './components/Navbar'
import About from './sections/About'
import Hero from './sections/Hero'
import Skills from './sections/skills'

function App() {
  return (

    <div className="relative isolate min-h-screen">

      <Navbar />

      <main>

        <Hero />

        <About />

        <Skills />

        {/* Work */}

        <section
          id="work"
          className="min-h-screen flex
                     items-center justify-center"
        >
          <h2 className="text-5xl font-bold">
            Selected Work
          </h2>
        </section>

        {/* Contact */}

        <section
          id="contact"
          className="min-h-screen flex
                     items-center justify-center"
        >
          <h2 className="text-5xl font-bold">
            Let's Talk
          </h2>
        </section>

      </main>

    </div>

  )
}

export default App