'use client'

import { useState } from 'react'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'

const TESTIMONIALS = [
  {
    name: 'Verified Zocdoc Patient',
    review: 'The only provider available on Sunday. So grateful for his great skills. It\'s very clear he cares about his patients.',
    rating: 5,
    service: 'Physical Therapy',
  },
  {
    name: 'Maria S.',
    review: 'The physical therapy team was exceptional. They came to my home and helped me recover faster than expected after my hip surgery.',
    rating: 5,
    service: 'Physical Therapy',
  },
  {
    name: 'Robert J.',
    review: 'Amazing service. They helped me regain independence in my daily activities after my stroke. Highly recommend.',
    rating: 5,
    service: 'Occupational Therapy',
  },
  {
    name: 'Linda M.',
    review: 'The speech therapist was patient and professional. My swallowing has improved significantly. I\'m so grateful.',
    rating: 5,
    service: 'Speech Therapy',
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  const next = () => setCurrent((c) => (c + 1) % TESTIMONIALS.length)

  const t = TESTIMONIALS[current]

  return (
    <section id="testimonials" className="section-padding bg-primary-900 text-white">
      <div className="container-max">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-accent-300">Patient Stories</p>
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            What Our Patients <span className="text-accent-300">Say</span>
          </h2>
        </div>

        <div className="mx-auto max-w-3xl">
          <div className="card bg-white/10 border-white/20 text-center backdrop-blur-sm">
            <div className="mb-4 flex justify-center gap-1">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-accent-400 text-accent-400" />
              ))}
            </div>
            <blockquote className="mb-6 text-lg italic text-white/90">
              &ldquo;{t.review}&rdquo;
            </blockquote>
            <div>
              <p className="font-bold text-white">{t.name}</p>
              <p className="text-sm text-white/60">{t.service}</p>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-center gap-6">
            <button
              onClick={prev}
              className="rounded-full p-2 border border-white/30 text-white hover:bg-white/10 transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all ${i === current ? 'w-6 bg-accent-400' : 'w-2 bg-white/30'}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="rounded-full p-2 border border-white/30 text-white hover:bg-white/10 transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
