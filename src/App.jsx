import { useLayoutEffect } from 'react'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SmoothScroll from './components/SmoothScroll'

import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Services from './sections/Services'
import Contact from './sections/Contact'

function App() {

  // Enable Motion animations after React mounts

  useLayoutEffect(() => {

    const html = document.documentElement

    html.setAttribute('data-app-ready', 'true')

    return () => {

      html.removeAttribute('data-app-ready')

    }

  }, [])

  return (

    <div className="min-h-screen bg-background">

      <SmoothScroll />

      <Navbar />

      <main>

        <Hero />

        <About />

        <Skills />

        <Projects />

        <Services />

        <Contact />

      </main>

      <Footer />

    </div>

  )
}

export default App