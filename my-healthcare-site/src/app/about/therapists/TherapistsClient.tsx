'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { Star, ArrowRight } from 'lucide-react'
import BookNowButton from '@/components/BookNowButton'
import BookingModal from '@/components/BookingModal'
import TherapistModal from '@/components/therapists/TherapistModal'
import { ACTIVE_THERAPISTS, type Therapist } from '@/data/therapists'

const STATS = [
  { stat: '16+', label: 'Therapists' },
  { stat: 'Licensed', label: '& Certified' },
  { stat: 'Serving', label: '5 Boroughs' },
]

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
})

export default function TherapistsClient() {
  const [selectedTherapist, setSelectedTherapist] = useState<Therapist | null>(null)
  const [bookingOpen, setBookingOpen] = useState(false)

  const sorted = [...ACTIVE_THERAPISTS].sort((a, b) => a.displayOrder - b.displayOrder)

  return (
    <div className="pt-16">
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative text-white overflow-hidden flex items-end min-h-[640px] sm:min-h-[540px] md:min-h-[560px] lg:min-h-[600px]">
        {/* Background */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <Image
            src="/images/therapist%20head%20section.png"
            alt="NYC Home Rehab therapist team"
            fill
            priority
            quality={90}
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: 'center 25%' }}
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to bottom, rgba(10,25,45,.18) 0%, rgba(10,25,45,.32) 35%, rgba(10,25,45,.65) 65%, rgba(10,25,45,.80) 100%)' }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 w-full max-w-[900px] mx-auto px-4 text-center pb-10 md:pb-14 pt-6">
          {/* Heading */}
          <motion.h1
            {...fadeUp(0)}
            className="font-extrabold text-white mb-6 text-[2.2rem] md:text-[3rem] lg:text-[clamp(3rem,5vw,4.5rem)]"
            style={{ lineHeight: 1.08, fontWeight: 800, textShadow: '0 2px 12px rgba(0,0,0,.3)' }}
          >
            Meet Our
            <br />
            <span className="text-accent-400">Expert Therapists</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            {...fadeUp(0.12)}
            className="mx-auto leading-relaxed text-base md:text-lg lg:text-[22px] mb-10"
            style={{ color: 'rgba(255,255,255,.92)', maxWidth: '760px' }}
          >
            Expert care from licensed, experienced professionals dedicated to your recovery across Manhattan, Brooklyn, and Queens.
          </motion.p>

          {/* Stats — glass cards */}
          <motion.div
            {...fadeUp(0.24)}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
          >
            {STATS.map(({ stat, label }, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-center text-center"
                style={{
                  background: 'rgba(255,255,255,.12)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255,255,255,.18)',
                  borderRadius: '20px',
                  padding: '18px 28px',
                  minWidth: '136px',
                }}
              >
                <p className="text-2xl font-bold text-white leading-none">{stat}</p>
                <p className="text-[11px] font-semibold text-white/70 uppercase tracking-wider mt-1.5">{label}</p>
              </div>
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            {...fadeUp(0.36)}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="#therapists"
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg font-bold bg-accent-500 text-primary-700 hover:bg-accent-400 transition-all duration-200 shadow-lg shadow-accent-500/30"
            >
              Meet Our Team
            </a>
            <button
              onClick={() => setBookingOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg font-bold border-2 border-white/80 text-white bg-transparent hover:bg-white hover:text-primary-700 transition-all duration-200"
            >
              Book Appointment
            </button>
          </motion.div>
        </div>
      </section>

      {/* Therapists grid */}
      <section id="therapists" className="py-20 px-4 md:px-8 bg-cream-light">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5 items-stretch">
            {sorted.map((therapist, i) => (
              <motion.div
                key={therapist.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: (i % 4) * 0.07 }}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-primary-900/8 hover:-translate-y-1 hover:border-accent-200 transition-all duration-300 group flex flex-col h-full"
              >
                {/* Photo — 4/5 aspect ratio, cream gradient bg */}
                <div
                  className="relative aspect-[4/5] bg-gradient-to-br from-accent-50 to-cream overflow-hidden flex-shrink-0"
                  aria-hidden={therapist.image ? undefined : true}
                >
                  {therapist.image && (
                    <Image
                      src={therapist.image}
                      alt={`Portrait of ${therapist.name}, ${therapist.profession} at NYC Home Rehab`}
                      fill
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    />
                  )}
                  {therapist.isFounder && (
                    <div className="absolute top-3 left-3 z-10 flex items-center gap-1 px-2.5 py-1 bg-accent-500 rounded-full shadow-md shadow-accent-500/30">
                      <Star size={10} fill="currentColor" className="text-primary-700" aria-hidden />
                      <span className="text-[10px] font-bold text-primary-700 uppercase tracking-wide">
                        Founder
                      </span>
                    </div>
                  )}
                  {therapist.image && (
                    <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-primary-900/30 to-transparent pointer-events-none" />
                  )}
                </div>

                {/* Content — flat mt-* structure, no wrapper divs */}
                <div className="p-3.5 flex flex-col flex-1">
                  <h2 className="text-[15px] font-bold text-primary-700 leading-tight line-clamp-2">
                    {therapist.name}
                  </h2>

                  <p className="text-[11px] font-semibold text-accent-700 tracking-wider mt-0.5">
                    {therapist.credentials}
                  </p>

                  <p className="text-xs text-gray-500 leading-snug line-clamp-2 mt-1.5">
                    {therapist.title}
                  </p>

                  {therapist.locations && therapist.locations.length > 0 && (
                    <p className="text-[10px] font-semibold text-primary-600 mt-1">
                      Midtown Manhattan Only
                    </p>
                  )}

                  <div className="flex flex-wrap gap-1 mt-2">
                    {therapist.serviceTypes.slice(0, 3).map((type) => (
                      <span
                        key={type}
                        className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-semibold bg-accent-50 text-primary-700 rounded border border-accent-200/50 whitespace-nowrap"
                      >
                        {type.replace('Physical Therapy ', '')}
                      </span>
                    ))}
                    {therapist.serviceTypes.length > 3 && (
                      <span className="text-[9px] text-gray-400 self-center">
                        +{therapist.serviceTypes.length - 3}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-gray-500 leading-snug line-clamp-3 mt-2 flex-1">
                    {therapist.shortBio}
                  </p>

                  <button
                    onClick={() => setSelectedTherapist(therapist)}
                    className="inline-flex items-center justify-center gap-1 w-full py-2 px-3 mt-2.5 bg-primary-600 hover:bg-accent-500 text-white hover:text-primary-700 font-bold text-[11px] uppercase tracking-widest rounded-md transition-all duration-200 group/btn"
                    aria-label={`View full profile for ${therapist.name}`}
                  >
                    View Profile
                    <ArrowRight
                      size={11}
                      className="group-hover/btn:translate-x-0.5 transition-transform"
                    />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join the team */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-700 mb-4">
            Interested in joining our team?
          </h2>
          <p className="text-gray-600 mb-6">
            We&apos;re always looking for passionate, experienced physical therapists who share our
            commitment to exceptional in-home care.
          </p>
          <a
            href="mailto:info@nychomerehab.com?subject=Therapist Application"
            className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Email Us Your CV
          </a>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-primary-600 text-white py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to meet your therapist?</h2>
          <p className="text-white/80 text-lg mb-8">
            Book a consultation and get matched with the specialist best suited to your needs.
          </p>
          <BookNowButton variant="white" size="lg" text="Book Free Consultation" />
        </div>
      </section>

      {/* Detail modal */}
      <TherapistModal
        therapist={selectedTherapist}
        isOpen={!!selectedTherapist}
        onClose={() => setSelectedTherapist(null)}
      />

      {/* Booking modal (hero CTA) */}
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  )
}
