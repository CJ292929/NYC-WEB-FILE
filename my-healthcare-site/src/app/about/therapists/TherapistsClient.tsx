'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { Star, ArrowRight, Users, Award, MapPin } from 'lucide-react'
import BookNowButton from '@/components/BookNowButton'
import TherapistModal from '@/components/therapists/TherapistModal'
import { THERAPISTS, type Therapist } from '@/data/therapists'

export default function TherapistsClient() {
  const [selectedTherapist, setSelectedTherapist] = useState<Therapist | null>(null)

  const sorted = [...THERAPISTS].sort((a, b) => a.displayOrder - b.displayOrder)

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative min-h-[400px] md:min-h-[460px] lg:min-h-[520px] overflow-hidden">
        {/* Background image */}
        <Image
          src="/images/therapist%20head%20section.png"
          alt="NYC Home Rehab therapist team"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Overlay — light top (faces show), dark bottom (text readable) */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary-900/40 via-primary-900/55 to-primary-900/92" />
        {/* Fade into cards background */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-cream-light to-transparent" />
        {/* Gold glows anchored near bottom where text lives */}
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-accent-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Content — anchored to bottom so faces stay visible */}
        <div className="relative z-10 h-full flex items-end justify-center pb-14 md:pb-18 lg:pb-20">
          <div className="max-w-4xl mx-auto px-4 text-center w-full">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
            >
              Meet Our{' '}
              <span className="text-accent-400">Expert Therapists</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg md:text-xl text-white/80 leading-relaxed max-w-2xl mx-auto mb-6"
            >
              Expert care from licensed, experienced professionals dedicated to your recovery.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap items-center justify-center gap-6 md:gap-10"
            >
              {[
                { icon: Users, stat: '16+', label: 'Therapists' },
                { icon: Award, stat: 'Licensed', label: '& Certified' },
                { icon: MapPin, stat: '5', label: 'Boroughs' },
              ].map(({ icon: Icon, stat, label }, i) => (
                <div key={i} className="flex items-center gap-3">
                  {i > 0 && <div className="hidden md:block w-px h-10 bg-white/20 -ml-3 mr-0" />}
                  <div className="w-11 h-11 rounded-full bg-accent-500/20 backdrop-blur-sm flex items-center justify-center border border-accent-400/30 flex-shrink-0">
                    <Icon size={18} className="text-accent-400" />
                  </div>
                  <div className="text-left">
                    <p className="text-xl font-bold text-white leading-none">{stat}</p>
                    <p className="text-[11px] text-white/60 uppercase tracking-wider mt-0.5">{label}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Therapists grid */}
      <section className="py-20 px-4 md:px-8 bg-cream-light">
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
                <div className="relative aspect-[4/5] bg-gradient-to-br from-accent-50 to-cream overflow-hidden flex-shrink-0">
                  <Image
                    src={therapist.image}
                    alt={`${therapist.name}, Physical Therapist at NYC Home Rehab`}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  />
                  {therapist.isFounder && (
                    <div className="absolute top-3 left-3 z-10 flex items-center gap-1 px-2.5 py-1 bg-accent-500 rounded-full shadow-md shadow-accent-500/30">
                      <Star size={10} fill="currentColor" className="text-primary-700" aria-hidden />
                      <span className="text-[10px] font-bold text-primary-700 uppercase tracking-wide">
                        Founder
                      </span>
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-primary-900/30 to-transparent pointer-events-none" />
                </div>

                {/* Content — flat mt-* structure, no wrapper divs */}
                <div className="p-3.5 flex flex-col flex-1">
                  <h2 className="text-[15px] font-bold text-primary-700 leading-tight line-clamp-2">
                    {therapist.name}
                  </h2>

                  <p className="text-[11px] font-semibold text-accent-700 uppercase tracking-wider mt-0.5">
                    {therapist.credentials}
                  </p>

                  <p className="text-xs text-gray-500 leading-snug line-clamp-2 mt-1.5">
                    {therapist.title}
                  </p>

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
    </div>
  )
}
