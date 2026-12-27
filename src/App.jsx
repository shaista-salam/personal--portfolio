import Background from './components/background'
import Navbar from './components/Navbar'

function App() {
  return (
    <div className="relative isolate min-h-screen">

      <Background />

      <Navbar />

      <main>

        {/* Home */}

        <section
          id="home"
          className="min-h-screen flex flex-col
                     items-center justify-center
                     text-center px-6 pt-24"
        >

          <p className="font-code text-primary-hover
                        text-xs tracking-[0.3em]
                        uppercase mb-6">
            Full-Stack Developer
          </p>

          <h1 className="font-heading font-bold
                         text-5xl md:text-8xl
                         tracking-tight">

            Shaista Salam
            <span className="text-primary">.</span>

          </h1>

          <p className="font-body text-muted
                        text-lg mt-6">
            Building my personal portfolio from scratch.
          </p>

        </section>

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