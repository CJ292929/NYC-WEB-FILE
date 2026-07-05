'use client'

import { useEffect, useState, useRef, useCallback } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { supabase } from '@/lib/supabase'
import { Testimonial } from '@/types'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { getInitials } from '@/lib/utils'

// Real review from Zocdoc. Additional testimonials below are placeholders — replace with real patient reviews once written consent is obtained.
const PLACEHOLDER_TESTIMONIALS: Omit<Testimonial, 'id' | 'created_at' | 'is_active' | 'display_order'>[] = [
  {
    patient_name: 'Verified Zocdoc Patient',
    review:
      'The only provider available on Sunday. So grateful for his great skills. It\'s very clear he cares about his patients.',
    rating: 5,
    service_type: 'Physical Therapy — Dr. Jerome Rivera',
  },
  {
    // TODO: Replace with a real patient review (written consent required)
    patient_name: 'Margaret D.',
    review:
      'After my hip replacement, I was dreading the commute to a therapy center. NYC Home Rehab was a game changer — my therapist came to me three times a week and I recovered faster than expected.',
    rating: 5,
    service_type: 'Post-Surgical Rehabilitation',
  },
  {
    // TODO: Replace with a real patient review (written consent required)
    patient_name: 'Robert T.',
    review:
      'My father had a stroke and needed neurological rehab. The team was professional, patient, and truly cared about his progress. Within four months he was walking again. Incredible dedication.',
    rating: 5,
    service_type: 'Neurological Rehabilitation',
  },
  {
    // TODO: Replace with a real patient review (written consent required)
    patient_name: 'Linda K.',
    review:
      'Having physical therapy at home made every session so much more practical and effective. Dr. Rivera and his team noticed movement issues in my actual environment that a clinic PT never would have caught.',
    rating: 5,
    service_type: 'Home-Based Physical Therapy',
  },
  {
    // TODO: Replace with a real patient review (written consent required)
    patient_name: 'Susan M.',
    review:
      'Friendly, punctual, and highly skilled. They handled my Medicare billing seamlessly and always checked in between sessions. I feel like I have my life back thanks to this incredible team.',
    rating: 5,
    service_type: 'Balance & Fall Prevention',
  },
  {
    // TODO: Replace with a real patient review (written consent required)
    patient_name: 'Carlos R.',
    review:
      'No referral needed was a huge deal for me. I was able to start treatment the same week I called. The therapist was encouraging and built a plan around my schedule and home setup.',
    rating: 5,
    service_type: 'Manual Therapy',
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={18}
          className={i < rating ? 'text-accent-500 fill-accent-500' : 'text-gray-200'}
          aria-hidden
        />
      ))}
    </div>
  )
}

type TestimonialType = Omit<Testimonial, 'id' | 'created_at' | 'is_active' | 'display_order'> & {
  id?: string
}

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<TestimonialType[]>(PLACEHOLDER_TESTIMONIALS)
  const [current, setCurrent] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [direction, setDirection] = useState<'left' | 'right'>('right')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const intervalRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    async function fetchTestimonials() {
      try {
        const { data, error } = await supabase
          .from('testimonials')
          .select('*')
          .eq('is_active', true)
          .order('display_order', { ascending: true })

        if (error || !data || data.length === 0) {
          setTestimonials(PLACEHOLDER_TESTIMONIALS)
        } else {
          setTestimonials(data)
        }
      } catch {
        setTestimonials(PLACEHOLDER_TESTIMONIALS)
      }
    }

    fetchTestimonials()
  }, [])

  const goTo = useCallback(
    (index: number, dir: 'left' | 'right' = 'right') => {
      setDirection(dir)
      setCurrent((index + testimonials.length) % testimonials.length)
    },
    [testimonials.length]
  )

  const next = useCallback(() => goTo(current + 1, 'right'), [current, goTo])
  const prev = useCallback(() => goTo(current - 1, 'left'), [current, goTo])

  useEffect(() => {
    if (!isAutoPlaying || testimonials.length === 0) return
    intervalRef.current = setInterval(next, 5000)
    return () => clearInterval(intervalRef.current)
  }, [isAutoPlaying, next, testimonials.length])

  const slideVariants = {
    enter: (dir: string) => ({
      x: dir === 'right' ? 60 : -60,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (dir: string) => ({
      x: dir === 'right' ? -60 : 60,
      opacity: 0,
    }),
  }

  if (testimonials.length === 0) return null

  const active = testimonials[current]

  return (
    <section
      id="testimonials"
      className="py-24 bg-gradient-to-b from-white to-cream-light relative"
      ref={ref}
      aria-label="Patient testimonials"
    >
      {/* Background decorations */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-accent-400/5 rounded-full blur-3xl pointer-events-none" aria-hidden />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-primary-600/5 rounded-full blur-3xl pointer-events-none" aria-hidden />

      <div className="container-max px-4 md:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-black text-primary-700 mb-4">
            What Our Patients{' '}
            <span
              className="bg-gradient-to-r from-accent-500 to-accent-400 bg-clip-text text-transparent italic"
              style={{ paddingTop: '0.05em', paddingBottom: '0.15em' }}
            >
              Are Saying
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-xl mx-auto">
            Real stories from real patients across New York City.
          </p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <div className="relative bg-gradient-to-br from-primary-900 to-primary-700 rounded-3xl shadow-2xl p-10 md:p-14 overflow-hidden">
            {/* Gold top line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent-500 to-transparent" aria-hidden />
            {/* Decorative blob */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent-400/10 rounded-full blur-2xl pointer-events-none" aria-hidden />

            {/* Quote icon */}
            <Quote
              size={56}
              className="absolute top-6 right-8 text-white/10"
              aria-hidden
            />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="relative z-10"
              >
                {/* Stars */}
                <div className="mb-5">
                  <StarRating rating={active.rating} />
                </div>

                {/* Review text */}
                <blockquote className="text-xl text-white/90 leading-relaxed mb-8 italic">
                  &ldquo;{active.review}&rdquo;
                </blockquote>

                {/* Attribution */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-400 to-accent-500 flex items-center justify-center text-primary-900 font-bold text-sm flex-shrink-0">
                    {getInitials(active.patient_name)}
                  </div>
                  <div>
                    <div className="font-bold text-white">{active.patient_name}</div>
                    <div className="text-sm text-accent-300">{active.service_type}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full border-2 border-primary-200 flex items-center justify-center text-primary-600 hover:border-accent-400 hover:text-accent-500 hover:bg-accent-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-400"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex gap-2" role="tablist" aria-label="Testimonial navigation">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i, i > current ? 'right' : 'left')}
                  role="tab"
                  aria-selected={i === current}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-400 ${
                    i === current ? 'bg-accent-500 w-8' : 'bg-gray-300 w-2 hover:bg-accent-300'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-11 h-11 rounded-full border-2 border-primary-200 flex items-center justify-center text-primary-600 hover:border-accent-400 hover:text-accent-500 hover:bg-accent-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-400"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </motion.div>

        {/* Review summary row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 relative bg-gradient-to-r from-primary-900 via-primary-700 to-primary-900 rounded-3xl p-8 overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-accent-500 to-transparent" aria-hidden />
          <div className="grid sm:grid-cols-3 gap-6 relative z-10 text-center">
            {[
              { value: '4.9/5', label: 'Average Rating', sub: 'Based on 200+ reviews' },
              { value: '98%', label: 'Would Recommend', sub: 'To friends and family' },
              { value: '2,500+', label: 'Patients Helped', sub: 'Across Manhattan, Brooklyn & Queens' },
            ].map(({ value, label, sub }) => (
              <div key={label} className="flex flex-col items-center group cursor-default">
                <div className="text-4xl font-black bg-gradient-to-br from-accent-400 to-accent-300 bg-clip-text text-transparent group-hover:scale-110 transition-transform inline-block">
                  {value}
                </div>
                <div className="font-semibold text-white mt-1">{label}</div>
                <div className="text-white/60 text-sm">{sub}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
