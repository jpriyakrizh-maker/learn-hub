import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Courses from './components/Courses.jsx'
import WhyUs from './components/WhyUs.jsx'
import About from './components/About.jsx'
import Instructors from './components/Instructors.jsx'
import Testimonials from './components/Testimonials.jsx'
import CTA from './components/CTA.jsx'
import Footer from './components/Footer.jsx'
import useReveal from './hooks/useReveal.js'

export default function App() {
  useReveal()
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Courses />
        <WhyUs />
        <About />
        <Instructors />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
