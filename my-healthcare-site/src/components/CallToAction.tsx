'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Phone } from 'lucide-react'
import BookNowButton from './BookNowButton'

export default function CallToAction() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="cta"
      className="relative"
      ref={ref}
      aria-label="Call to action"
    >
      {/* Navy gradient background — full section width */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-900 via-primary-700 to-primary-900" aria-hidden />

      {/* Shimmer sweep — overflow-hidden scoped here so heading ink can paint freely */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent-400/10 to-transparent -skew-x-12 animate-shimmer" />
      </div>

      {/* Gold top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent-500 to-transparent" aria-hidden />


      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="relative z-10 max-w-6xl mx-auto px-6 py-20 md:py-24 text-center text-white"
      >
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6">
          Start Physical Therapy
          <span
            className="block bg-gradient-to-r from-accent-400 via-accent-300 to-accent-400 bg-clip-text text-transparent"
            style={{ paddingTop: '0.05em', paddingBottom: '0.15em' }}
          >
            at Home Today
          </span>
        </h2>

        <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          A free 15-minute phone consultation is all it takes. Our care team will review your
          condition, answer your questions, and match you with the right licensed physical
          therapist — usually within 48 hours.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <BookNowButton
            size="lg"
            variant="white"
            text="Book Free Consultation"
          />
          <a
            href="tel:+13479970221"
            className="group flex items-center gap-2 border-2 border-white/40 text-white hover:bg-white hover:text-primary-700 font-bold px-8 py-4 text-lg rounded-2xl transition-all duration-300"
            aria-label="Call us now"
          >
            <Phone size={18} aria-hidden />
            347-997-0221
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" aria-hidden />
          </a>
        </div>

        <p className="mt-8 text-white/50 text-sm">
          No obligation · No credit card required · Appointments usually available within 48 hours
        </p>
      </motion.div>
    </section>
  )
}
