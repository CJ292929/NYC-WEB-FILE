'use client'

import { motion } from 'framer-motion'
import { Home, Phone, MapPin, CheckCircle2 } from 'lucide-react'
import BookNowButton from '@/components/BookNowButton'
import PageHero from '@/components/PageHero'

const DOT_BG = `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3Ccircle cx='13' cy='13' r='3'/%3E%3C/g%3E%3C/svg%3E")`

const SERVICES = [
  'Orthopedic Physical Therapy',
  'Post-Surgical Recovery',
  'Balance & Fall Prevention',
  'Neurological Rehabilitation',
  'Manual Therapy',
  'Mobility Improvement',
]

export default function BrooklynClient() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <PageHero
        badge="BROOKLYN"
        heading="Brooklyn In-Home Physical Therapy"
        description="NYC Home Rehab provides licensed in-home physical therapy services throughout Williamsburg, Brooklyn. Our therapists travel directly to your home to deliver personalized rehabilitation, post-surgical recovery, balance training, neurological rehabilitation, orthopedic care, and mobility improvement."
      />

      {/* Main card */}
      <section className="py-20 px-4 md:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl overflow-hidden shadow-lg"
          >
            <div className="grid lg:grid-cols-2">
              {/* Left — decorative */}
              <div className="h-64 lg:h-auto bg-primary-600 relative overflow-hidden min-h-[260px] flex items-center justify-center">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: DOT_BG }} />
                <div className="text-center z-10 px-6">
                  <Home size={64} className="text-white/30 mx-auto mb-4" />
                  <p className="text-white/70 text-sm">Service area photo coming soon</p>
                </div>
                <div className="absolute bottom-4 left-4 bg-white/90 rounded-xl px-3 py-1.5">
                  <span className="text-primary-600 font-bold text-sm">Brooklyn</span>
                  <p className="text-primary-500 text-xs font-medium">In-Home Physical Therapy</p>
                </div>
              </div>

              {/* Right — details */}
              <div className="p-8 lg:p-10">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h2 className="text-2xl md:text-3xl font-bold text-primary-600">Brooklyn</h2>
                  <span className="text-xs bg-accent-50 text-accent-700 font-semibold px-3 py-1 rounded-full border border-accent-200">
                    In-Home Physical Therapy
                  </span>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  NYC Home Rehab provides licensed in-home physical therapy services throughout Williamsburg, Brooklyn. Our therapists travel directly to your home to deliver personalized rehabilitation, post-surgical recovery, balance training, neurological rehabilitation, orthopedic care, and mobility improvement.
                </p>

                <div className="space-y-4 mb-6">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Home size={15} className="text-primary-600" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Service Type</p>
                      <p className="text-sm text-gray-600">In-Home Physical Therapy</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin size={15} className="text-primary-600" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Coverage Area</p>
                      <p className="text-sm text-gray-600">Williamsburg, Brooklyn</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone size={15} className="text-primary-600" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Phone</p>
                      <a href="tel:+13479970221" className="text-sm text-primary-600 hover:underline">(347) 997-0221</a>
                    </div>
                  </div>
                </div>

                {/* Services */}
                <div className="mb-6">
                  <p className="text-xs uppercase font-semibold text-gray-400 tracking-widest mb-2">Services provided</p>
                  <div className="flex flex-wrap gap-1.5">
                    {SERVICES.map(s => (
                      <span key={s} className="text-xs bg-primary-50 text-primary-600 font-medium px-2.5 py-1 rounded-full">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="tel:+13479970221"
                    className="inline-flex items-center justify-center gap-2 border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 text-sm"
                  >
                    <Phone size={14} />
                    Call Now
                  </a>
                  <BookNowButton size="sm" variant="primary" text="Book Appointment" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why in-home highlights */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Why Choose In-Home PT?
            </h2>
            <p className="text-gray-600">Expert care delivered directly to your door in Williamsburg.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { title: 'No Transportation Required', desc: 'Your therapist comes to you — no need to travel after surgery or during pain flares.' },
              { title: 'One-on-One Attention', desc: 'Every session is dedicated entirely to you with zero shared time.' },
              { title: 'Real-World Environment', desc: 'Train on your actual stairs, floors, and spaces for faster real-life recovery.' },
              { title: 'Flexible Scheduling', desc: 'Early mornings and evenings available to fit around your life.' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="flex items-start gap-3 bg-gray-50 rounded-2xl p-5 border border-gray-100"
              >
                <CheckCircle2 size={18} className="text-primary-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-900 text-sm mb-1">{item.title}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-600 text-white py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">We Come to You in Brooklyn</h2>
          <p className="text-white/80 text-lg mb-8">
            No transportation required. Book your first in-home session today. Free consultation available.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <BookNowButton variant="white" size="lg" text="Book Appointment" />
            <a
              href="tel:+13479970221"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/70 text-white hover:bg-white hover:text-primary-600 font-semibold px-8 py-4 text-lg rounded-lg transition-all duration-200"
            >
              <Phone size={18} />
              Call 347-997-0221
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
