'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { CheckCircle2, Star } from 'lucide-react'
import Image from 'next/image'
import BookNowButton from './BookNowButton'

const STATS = [
  { value: 3, suffix: '', label: 'NYC Locations' },
  { value: 21, suffix: '+', label: 'Therapy Services' },
  { value: 15, suffix: '+', label: 'Licensed Therapists' },
  { value: 3, suffix: '', label: 'Boroughs Served' },
]

const HIGHLIGHTS = [
  'No referral needed — Direct Access PT in New York State',
  'In-home, outpatient clinic & telehealth appointments',
  'Medicare Part B & commercial insurance accepted',
  'Early morning and evening appointments available',
  'Locations in Midtown Manhattan, Woodside & Astoria',
  'Founded by Dr. Jerome T. Rivera Jr., PT, DPT',
]

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    const duration = 1800
    const start = performance.now()
    const tick = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(tick)
      else setCount(target)
    }
    requestAnimationFrame(tick)
  }, [inView, target])

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="about"
      className="relative py-14 md:py-16 lg:py-20 bg-gradient-to-b from-white to-cream-light"
      ref={ref}
      aria-label="About us"
    >
      {/* Decorative gold dot grid */}
      <div className="absolute top-10 right-10 opacity-[0.035] pointer-events-none" aria-hidden>
        <div className="grid grid-cols-8 gap-3">
          {Array.from({ length: 64 }).map((_, i) => (
            <div key={i} className="w-2 h-2 rounded-full bg-accent-500" />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative mb-8 mr-8 md:mb-0 md:mr-0"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] group">
              <Image
                src="/images/therapists/jerome-rivera.jpg"
                alt="Dr. Jerome T. Rivera Jr., PT, DPT — Founder of NYC Home Rehab Physical Therapy"
                fill
                priority
                quality={90}
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/40 to-transparent" />

              {/* Founder badge */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 px-4 py-2 bg-white rounded-full shadow-xl border-2 border-accent-400">
                <Star size={11} className="text-accent-500 fill-accent-500" aria-hidden />
                <span className="text-[11px] font-bold text-primary-700 uppercase tracking-wider">Founder</span>
              </div>

              {/* Name overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-primary-900 via-primary-900/80 to-transparent">
                <p className="text-white font-bold text-lg leading-tight">Dr. Jerome T. Rivera Jr.</p>
                <p className="text-accent-400 text-xs font-semibold uppercase tracking-wider mt-0.5">PT, DPT • Founder</p>
              </div>
            </div>

            {/* Floating stats card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -bottom-6 right-0 md:-right-6 bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-5 border border-accent-200 max-w-[220px]"
            >
              <div className="text-xl font-black text-primary-600 leading-tight">Meet our care team</div>
              <div className="text-sm text-gray-500 mt-1 font-medium">Physical therapy, massage &amp; acupuncture</div>
            </motion.div>

            <div className="absolute -top-4 -left-4 w-24 h-24 bg-accent-100 rounded-2xl -z-10" />
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-primary-50 rounded-full -z-10" />
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col justify-center gap-6 self-stretch"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary-700 tracking-tight">
              Physical Therapy That{' '}
              <span className="relative">
                <span
                  className="bg-gradient-to-r from-accent-500 to-accent-400 bg-clip-text text-transparent"
                  style={{ paddingTop: '0.05em', paddingBottom: '0.15em' }}
                >
                  Comes To You
                </span>
                <span className="absolute -bottom-1 left-0 right-0 h-2 bg-accent-400/20 -skew-x-3 rounded block" />
              </span>
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed">
              NYC Home Rehab Physical Therapy PLLC was founded in 2025 by{' '}
              <strong className="text-primary-700">Dr. Jerome T. Rivera Jr., PT, DPT</strong> with
              a single mission: to provide skilled, compassionate, and individualized physical
              therapy where patients need it most — at home, in clinic, or via telehealth.
            </p>

            <p className="text-gray-600 leading-relaxed">
              Our hybrid care model means you can start treatment in your home and transition to
              one of our three NYC clinic locations in Midtown Manhattan, Woodside, or Astoria as
              you progress. With our care team, we serve Manhattan, Brooklyn, and Queens —
              offer 21+ specialized services tailored to your condition and recovery goals.
            </p>

            <ul className="space-y-2">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-accent-50 transition-all group/item"
                >
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent-500 to-accent-400 flex items-center justify-center shadow flex-shrink-0 group-hover/item:scale-110 transition-transform">
                    <CheckCircle2 size={16} className="text-white" aria-hidden />
                  </div>
                  <span className="text-primary-700 font-medium text-sm">{item}</span>
                </li>
              ))}
            </ul>

            <BookNowButton size="lg" variant="primary" text="Meet Our Team & Book" />
          </motion.div>
        </div>

        {/* Stats bar — navy gradient card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 relative bg-gradient-to-r from-primary-900 via-primary-700 to-primary-900 rounded-3xl shadow-2xl p-8 md:p-10 overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent-500 to-transparent" aria-hidden />
          <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-accent-500/10 blur-3xl pointer-events-none" aria-hidden />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-blue-400/10 blur-3xl pointer-events-none" aria-hidden />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
            {STATS.map(({ value, suffix, label }) => (
              <div key={label} className="text-center group cursor-default">
                <div className="text-5xl md:text-6xl font-black bg-gradient-to-br from-accent-400 to-accent-300 bg-clip-text text-transparent group-hover:scale-110 transition-transform inline-block">
                  <Counter target={value} suffix={suffix} />
                </div>
                <div className="text-white/80 text-sm font-medium mt-2 uppercase tracking-wider">{label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
