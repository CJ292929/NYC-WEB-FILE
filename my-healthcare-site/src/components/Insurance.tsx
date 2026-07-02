'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { Phone } from 'lucide-react'
import { INSURANCE_PROVIDERS as PROVIDERS } from '@/data/insurance'

const MARQUEE_LOGOS = [...PROVIDERS, ...PROVIDERS]

export default function Insurance() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: '-80px' })

  return (
    <section
      id="insurance"
      className="py-16 md:py-20 bg-gradient-to-b from-white to-cream-light"
      ref={sectionRef}
      aria-label="Insurance accepted"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary-700 mb-4 tracking-tight">
            We Accept Your{' '}
            <span
              className="bg-gradient-to-r from-accent-500 to-accent-400 bg-clip-text text-transparent italic"
              style={{ paddingTop: '0.05em', paddingBottom: '0.15em' }}
            >
              Insurance
            </span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Quality care shouldn&apos;t be out of reach. We work with most major insurance providers
            so you can focus on recovery, not paperwork.
          </p>
        </motion.div>
      </div>

      {/* Infinite marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative overflow-hidden py-6"
      >
        {/* Left fade */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-24 md:w-40 bg-gradient-to-r from-white to-transparent z-10"
          aria-hidden="true"
        />
        {/* Right fade */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-24 md:w-40 bg-gradient-to-l from-white to-transparent z-10"
          aria-hidden="true"
        />

        <div className="flex items-center animate-ticker" style={{ width: 'max-content' }}>
          {MARQUEE_LOGOS.map((provider, i) => (
            <div
              key={`${provider.id}-${i}`}
              className="flex-shrink-0 w-40 md:w-52 mx-10 md:mx-16 group"
            >
              <div className="relative h-16 md:h-20 w-full">
                <Image
                  src={provider.logo}
                  alt={`${provider.name} insurance`}
                  fill
                  sizes="160px"
                  className="object-contain grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Screen-reader accessible list */}
        <ul className="sr-only">
          {PROVIDERS.map((p) => (
            <li key={p.id}>{p.name}</li>
          ))}
        </ul>
      </motion.div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 text-center"
      >
        <p className="text-gray-600 text-lg mb-1">Don&apos;t see your insurance?</p>
        <p className="text-gray-500 text-sm mb-6">
          Call us to verify your coverage — we may still be able to help.
        </p>
        <a
          href="tel:+13479970221"
          className="inline-flex items-center gap-2 bg-primary-700 hover:bg-accent-500 text-white hover:text-primary-900 font-bold px-8 py-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          <Phone size={18} aria-hidden />
          Call 347-997-0221
        </a>
      </motion.div>
    </section>
  )
}
