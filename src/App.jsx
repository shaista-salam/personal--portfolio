import Navbar from './components/Navbar'

import Hero from './sections/Hero'

function App() {
  return (

    <div className="relative isolate min-h-screen">

      <Navbar />

      <main>

        <Hero />

        {/* About */}

        <section
          id="about"
          className="min-h-screen flex
                     items-center justify-center"
        >
          <h2 className="text-5xl font-bold">
            About Me
          </h2>
        </section>

        {/* Skills */}

        <section
          id="skills"
          className="min-h-screen flex
                     items-center justify-center"
        >
          <h2 className="text-5xl font-bold">
            My Skills
          </h2>
        </section>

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