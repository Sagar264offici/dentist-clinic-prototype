import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import AboutDoctor from '../components/AboutDoctor'
import Services from '../components/Services'
import WhyChooseUs from '../components/WhyChooseUs'
import TreatmentProcess from '../components/TreatmentProcess'
import Gallery from '../components/Gallery'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import AppointmentForm from '../components/AppointmentForm'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import FloatingWhatsApp from '../components/FloatingWhatsApp'
import BackToTop from '../components/BackToTop'

function Home({ darkMode, toggleDarkMode }) {
  return (
    <>
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      
      <main id="main-content" className="relative">
        <Hero />
        <AboutDoctor />
        <Services />
        <WhyChooseUs />
        <TreatmentProcess />
        <Gallery />
        <Testimonials />
        <FAQ />
        
        {/* Call to action form / Appointment booking */}
        <AppointmentForm />
        
        <Contact />
      </main>

      <Footer />
      
      {/* Floating Utilities */}
      <FloatingWhatsApp />
      <BackToTop />
    </>
  )
}

export default Home
