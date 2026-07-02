import Navbar from '@/components/public/Navbar'
import Hero from '@/components/public/Hero'
import InsuranceMarquee from '@/components/public/InsuranceMarquee'
import Services from '@/components/public/Services'
import Insurance from '@/components/public/Insurance'
import Testimonials from '@/components/public/Testimonials'
import CTA from '@/components/public/CTA'
import Footer from '@/components/public/Footer'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <InsuranceMarquee />
        <Services />
        <Insurance />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
