import useReveal from './hooks/useReveal.js'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Experience from './components/Experience.jsx'
import Gallery from './components/Gallery.jsx'
import Steps from './components/Steps.jsx'
import Testimonials from './components/Testimonials.jsx'
import FAQ from './components/FAQ.jsx'
import FinalCTA from './components/FinalCTA.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import FloatingWA from './components/FloatingWA.jsx'

export default function App() {
  useReveal()
  return (
    <>
      <Nav />
      <Hero />
      <Services />
      <Experience />
      <Gallery />
      <Steps />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Contact />
      <Footer />
      <FloatingWA />
    </>
  )
}
