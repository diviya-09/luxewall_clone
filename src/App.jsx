import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import WhyUs from './components/WhyUs'
import Services from './components/Services'
import Process from './components/Process'
import Projects from './components/Projects'
import Testimonials from './components/Testimonials'
import Blog from './components/Blog'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'

export default function App() {
  return (
    <div className="min-h-screen">
      {/* 1. Top bar */}
      <TopBar />

      {/* 2. Sticky navbar */}
      <Navbar />

      {/* 3. Hero */}
      <Hero />

      {/* 4. About */}
      <About />

      {/* 5. Why choose us */}
      <WhyUs />

      {/* 6. Services */}
      <Services />

      {/* 7. Process */}
      <Process />

      {/* 8. Projects / Gallery */}
      <Projects />

      {/* 9. Testimonials */}
      <Testimonials />

      {/* 10. Blog */}
      <Blog />

      {/* 11. Contact */}
      <Contact />

      {/* 12. Footer */}
      <Footer />

      {/* Floating WhatsApp button */}
      <WhatsAppFloat />
    </div>
  )
}
