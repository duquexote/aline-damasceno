import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Approach from './components/Approach'
import ForWhom from './components/ForWhom'
import HowItWorks from './components/HowItWorks'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import CTAFinal from './components/CTAFinal'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Approach />
        <ForWhom />
        <HowItWorks />
        <Testimonials />
        <FAQ />
        <CTAFinal />
      </main>
      <Footer />
    </>
  )
}
