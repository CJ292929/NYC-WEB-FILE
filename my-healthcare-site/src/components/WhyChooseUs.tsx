'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Home,
  Clock,
  BadgeCheck,
  HeartHandshake,
  Wallet,
  MapPin,
  Laptop,
  UserCheck,
} from 'lucide-react'
import BookNowButton from './BookNowButton'

const REASONS = [
  {
    icon: Home,
    title: 'In-Home PT Delivered to You',
    description:
      'No commute, no waiting room. Our licensed PTs travel to your home across Manhattan, Brooklyn, and Queens — bringing everything needed for a full clinical session.',
  },
  {
    icon: BadgeCheck,
    title: 'No Referral Required',
    description:
      'New York State allows Direct Access to physical therapy — you can start treatment immediately without waiting for a doctor\'s referral for up to 10 visits or 30 days.',
  },
  {
    icon: Laptop,
    title: 'Hybrid Care Model',
    description:
      'Start treatment at home and transition to one of our three NYC clinic locations — Midtown Manhattan, Woodside, or Astoria — as your recovery progresses.',
  },
  {
    icon: Clock,
    title: 'Flexible Scheduling',
    description:
      'Early morning and evening appointments available to fit around your schedule. We work hard to get you started quickly, often within 24–48 hours.',
  },
  {
    icon: Wallet,
    title: 'Medicare & Insurance Accepted',
    description:
      'We accept Medicare Part B and commercial insurance with out-of-network benefits. Our team handles all billing paperwork so you can focus on recovery.',
  },
  {
    icon: UserCheck,
    title: 'Expert, Caring Team',
    description:
      'Founded by Dr. Jerome T. Rivera Jr., PT, DPT, our team of 15+ licensed therapists bring specialized expertise across orthopedics, neurology, geriatrics, and more.',
  },
  {
    icon: MapPin,
    title: '3 NYC Clinic Locations',
    description:
      'Midtown Manhattan (W 45th St), Woodside (67th St), and Astoria (30th Ave) — convenient outpatient locations for when you\'re ready to come to us.',
  },
  {
    icon: HeartHandshake,
    title: 'Patient-Centered Approach',
    description:
      'We listen first. Our mission is to provide skilled, compassionate, individualized care so patients can move better, live better, and maintain independence.',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function WhyChooseUs() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="why-choose-us"
      className="py-14 md:py-16 lg:py-20 bg-gradient-to-b from-white via-cream-light to-white relative"
      ref={ref}
      aria-label="Why choose us"
    >
      {/* Background decorative blobs */}
      <div className="absolute top-40 left-10 w-72 h-72 bg-accent-400/5 rounded-full blur-3xl pointer-events-none" aria-hidden />
      <div className="absolute bottom-40 right-10 w-72 h-72 bg-primary-600/5 rounded-full blur-3xl pointer-events-none" aria-hidden />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-8"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-700 mb-4 tracking-tight">
            Why Choose{' '}
            <span
              className="bg-gradient-to-r from-accent-500 to-accent-400 bg-clip-text text-transparent"
              style={{ paddingTop: '0.05em', paddingBottom: '0.15em' }}
            >
              NYC Home Rehab PT
            </span>
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            We combine clinical excellence with genuine compassion to deliver physical therapy
            outcomes that restore your independence — on your schedule, in your space.
          </p>
        </motion.div>

        {/* Reasons Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {REASONS.map(({ icon: Icon, title, description }, i) => (
            <motion.div
              key={title}
              variants={itemVariants}
              className="group relative bg-white p-7 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-gray-100 hover:border-accent-200 overflow-hidden"
            >
              {/* Number badge */}
              <div className="absolute -top-3 -right-3 w-11 h-11 rounded-full bg-gradient-to-br from-accent-400 to-accent-500 flex items-center justify-center text-white font-black text-xs shadow-xl">
                {String(i + 1).padStart(2, '0')}
              </div>

              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-50 to-accent-50 group-hover:from-primary-700 group-hover:to-primary-900 flex items-center justify-center mb-5 transition-all duration-300 border border-primary-100 group-hover:border-transparent">
                <Icon
                  size={24}
                  className="text-primary-600 group-hover:text-accent-400 transition-colors duration-300"
                  aria-hidden
                />
              </div>

              <h3 className="text-lg font-bold text-primary-700 mb-3 group-hover:text-primary-900 transition-colors">
                {title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {description}
              </p>

              {/* Bottom gold accent */}
              <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-accent-400 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform origin-center duration-500" aria-hidden />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA — navy gradient */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-10 relative bg-gradient-to-r from-primary-900 via-primary-700 to-primary-900 rounded-3xl p-8 md:p-10 overflow-hidden shadow-2xl text-center text-white"
        >
          {/* Shimmer overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent-400/10 to-transparent -skew-x-12 animate-shimmer pointer-events-none" aria-hidden />
          {/* Gold top border */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent-500 to-transparent" aria-hidden />
          {/* Decorative circle */}
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-accent-400/10 rounded-full blur-3xl pointer-events-none" aria-hidden />

          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-black mb-2">
              Ready to Start Physical Therapy at Home?
            </h3>
            <p className="text-white/80 mb-5 max-w-xl mx-auto">
              No referral needed. Book a free 15-minute consultation today — appointments often available within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <BookNowButton variant="white" text="Book Free Consultation" size="lg" />
              <a
                href="tel:+13479970221"
                className="border-2 border-white/40 text-white hover:bg-white/10 font-semibold px-8 py-3 rounded-2xl transition-all duration-200 inline-flex items-center justify-center"
              >
                Call 347-997-0221
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
