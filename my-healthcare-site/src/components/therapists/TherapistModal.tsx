'use client'

import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, GraduationCap, Award, Briefcase, BookOpen, CheckCircle2, Phone } from 'lucide-react'
import Image from 'next/image'
import BookNowButton from '@/components/BookNowButton'
import type { Therapist } from '@/data/therapists'

interface Props {
  therapist: Therapist | null
  isOpen: boolean
  onClose: () => void
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-lg font-bold text-primary-700 mb-1 inline-block">
        {title}
      </h3>
      <div className="w-12 h-0.5 bg-accent-500 mb-4" />
      {children}
    </div>
  )
}

export default function TherapistModal({ therapist, isOpen, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return
    closeRef.current?.focus()
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && therapist && (
        <motion.div
          key="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60]"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Scroll container */}
          <div
            className="absolute inset-0 flex items-center justify-center p-4 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label={`${therapist.name} full profile`}
          >
            <motion.div
              initial={{ scale: 0.95, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 16 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-4xl w-full shadow-2xl relative my-auto"
            >
              {/* Close button */}
              <button
                ref={closeRef}
                onClick={onClose}
                className="absolute top-4 right-4 z-10 bg-white shadow-md rounded-full p-2 text-gray-500 hover:text-primary-600 hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-primary-600"
                aria-label="Close profile"
              >
                <X size={18} />
              </button>

              {/* Header: image + basic info */}
              <div className="grid md:grid-cols-[1fr_2fr] rounded-t-2xl overflow-hidden">
                {/* Photo */}
                <div className="relative aspect-square md:aspect-auto md:min-h-[300px] bg-primary-50 overflow-hidden">
                  <Image
                    src={therapist.image}
                    alt={`${therapist.name}, Physical Therapist at NYC Home Rehab`}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  {therapist.isFounder && (
                    <div className="absolute top-4 left-4 bg-accent-500 text-primary-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide flex items-center gap-1.5 shadow-md">
                      ★ Founder
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-6 md:p-8 flex flex-col justify-center bg-white">
                  <div className="text-xs font-bold uppercase tracking-widest text-accent-700 mb-2">
                    Physical Therapist
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-primary-700 mb-1 pr-8">
                    {therapist.name}
                  </h2>
                  <div className="text-accent-700 font-semibold text-base mb-1">
                    {therapist.credentials}
                  </div>
                  <div className="text-gray-500 text-sm mb-4">{therapist.title}</div>
                  <div className="flex flex-wrap gap-2">
                    {therapist.serviceTypes.map((type) => (
                      <span
                        key={type}
                        className="bg-primary-50 text-primary-700 text-xs font-semibold px-3 py-1 rounded-full border border-primary-100"
                      >
                        {type}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="px-6 md:px-8 py-8 space-y-8">
                {/* About */}
                <Section title="About">
                  <div className="space-y-4">
                    {therapist.fullBio.map((para, i) => (
                      <p key={i} className="text-gray-600 leading-relaxed">
                        {para}
                      </p>
                    ))}
                  </div>
                </Section>

                {/* Specializations */}
                <Section title="Specializations">
                  <ul className="grid sm:grid-cols-2 gap-2.5">
                    {therapist.specializations.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                        <CheckCircle2
                          size={16}
                          className="text-accent-500 flex-shrink-0 mt-0.5"
                          aria-hidden
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Section>

                {/* Education */}
                <Section title="Education">
                  <ul className="space-y-3">
                    {therapist.education.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-gray-700">
                        <GraduationCap
                          size={16}
                          className="text-accent-500 flex-shrink-0 mt-0.5"
                          aria-hidden
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Section>

                {/* Certifications */}
                <Section title="Certifications & Licenses">
                  <ul className="space-y-3">
                    {therapist.certifications.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-gray-700">
                        <Award
                          size={16}
                          className="text-accent-500 flex-shrink-0 mt-0.5"
                          aria-hidden
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Section>

                {/* Clinical Experience */}
                {therapist.experience && therapist.experience.length > 0 && (
                  <Section title="Clinical Experience">
                    <ul className="space-y-3">
                      {therapist.experience.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm text-gray-700">
                          <Briefcase
                            size={16}
                            className="text-accent-500 flex-shrink-0 mt-0.5"
                            aria-hidden
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Section>
                )}

                {/* Teaching */}
                {therapist.teaching && therapist.teaching.length > 0 && (
                  <Section title="Teaching & Academic">
                    <ul className="space-y-3">
                      {therapist.teaching.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm text-gray-700">
                          <BookOpen
                            size={16}
                            className="text-accent-500 flex-shrink-0 mt-0.5"
                            aria-hidden
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Section>
                )}

                {/* Languages */}
                {therapist.languages && therapist.languages.length > 0 && (
                  <Section title="Languages">
                    <div className="flex flex-wrap gap-2">
                      {therapist.languages.map((lang) => (
                        <span
                          key={lang}
                          className="bg-cream text-primary-700 text-sm font-medium px-4 py-1.5 rounded-full border border-primary-100"
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                  </Section>
                )}

                {/* CTA */}
                <div className="bg-primary-600 text-white rounded-xl p-6 text-center">
                  <h3 className="text-lg font-semibold mb-1">
                    Ready to schedule with {therapist.name.split(' ')[0]}?
                  </h3>
                  <p className="text-white/70 text-sm mb-5">
                    Book a free consultation — in-clinic or in-home, your choice.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <BookNowButton variant="white" size="md" text="Book a Consultation" />
                    <a
                      href="tel:+13479970221"
                      className="inline-flex items-center justify-center gap-2 border-2 border-white text-white hover:bg-white hover:text-primary-700 font-semibold px-6 py-3 rounded-lg transition-all duration-200"
                    >
                      <Phone size={16} aria-hidden />
                      347-997-0221
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
