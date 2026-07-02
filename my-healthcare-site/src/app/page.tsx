import Hero from '@/components/Hero'
import About from '@/components/About'
import Services from '@/components/Services'
import WhyChooseUs from '@/components/WhyChooseUs'
import Insurance from '@/components/Insurance'
import FAQ from '@/components/FAQ'
import Testimonials from '@/components/Testimonials'
import CallToAction from '@/components/CallToAction'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <Insurance />
      <FAQ />
      <Testimonials />
      <CallToAction />
      <Contact />
    </main>
  )
}
