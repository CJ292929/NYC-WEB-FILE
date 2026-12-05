'use client'

import { useState } from 'react'
import type { ElementType } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import {
  ChevronRight, CheckCircle2, Clock, Shield, MapPin, Phone,
  ChevronDown, ArrowRight, Activity, Hand, Zap, Dumbbell,
} from 'lucide-react'
import BookNowButton from '@/components/BookNowButton'
import { type Service, type Category, SERVICES } from '@/data/services'

const CATEGORY_COLOR: Record<Category, string> = {
  'Therapy Programs': 'text-primary-600 bg-primary-50',
  'Manual Techniques': 'text-green-600 bg-green-50',
  'Specialized Treatments': 'text-purple-600 bg-purple-50',
  'Training & Assessment': 'text-orange-600 bg-orange-50',
}

const CATEGORY_ICONS: Record<Category, ElementType> = {
  'Therapy Programs': Activity,
  'Manual Techniques': Hand,
  'Specialized Treatments': Zap,
  'Training & Assessment': Dumbbell,
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
        aria-expanded={open}
      >
        <span className="font-semibold text-gray-900 pr-4">{q}</span>
        <ChevronDown
          size={18}
          className={`flex-shrink-0 text-gray-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4">
          {a}
        </div>
      )}
    </div>
  )
}

export default function ServicePageClient({ service }: { service: Service }) {
  const related = SERVICES.filter((s) => service.relatedServices.includes(s.slug))
  const CategoryIcon = CATEGORY_ICONS[service.category]
  const catColor = CATEGORY_COLOR[service.category]

  return (
    <div className="pt-16">
      {/* Hero — full-width background image */}
      <section className="relative w-full min-h-[400px] md:min-h-[460px] lg:min-h-[520px] overflow-hidden flex items-center py-12">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={service.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Horizontal gradient — left opaque, right reveals image */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-primary-900 via-primary-900/85 to-primary-900/40" />
        {/* Bottom gradient — darkens for CTA readability */}
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-primary-900/60 via-transparent to-transparent" />

        {/* Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 md:px-8 w-full">
          <div className="max-w-3xl space-y-6 text-white">

            {/* Breadcrumbs */}
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2 text-sm text-white/80"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-accent-400 transition-colors">Home</Link>
              <ChevronRight size={14} />
              <Link href="/services" className="hover:text-accent-400 transition-colors">Services</Link>
              <ChevronRight size={14} />
              <span className="text-accent-400">{service.name}</span>
            </motion.nav>

            {/* Category badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="inline-flex items-center gap-2 bg-accent-500/20 backdrop-blur-md border border-accent-500/40 px-4 py-2 rounded-full text-accent-400 font-bold text-xs uppercase tracking-widest">
                <CategoryIcon size={14} aria-hidden="true" />
                {service.category}
              </span>
            </motion.div>

            {/* Service name */}
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-7xl font-bold"
            >
              {service.name}
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg md:text-xl text-white/90 leading-relaxed max-w-2xl"
            >
              {service.shortDescription}
            </motion.p>

            {/* Trust stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-6 pt-2"
            >
              <div className="flex items-center gap-2 text-white/90">
                <Clock size={20} className="text-accent-400" aria-hidden="true" />
                <span className="font-semibold">{service.duration}</span>
              </div>
              <div className="flex items-center gap-2 text-white/90">
                <Shield size={20} className="text-accent-400" aria-hidden="true" />
                <span className="font-semibold">Insurance Accepted</span>
              </div>
              <div className="flex items-center gap-2 text-white/90">
                <CheckCircle2 size={20} className="text-accent-400" aria-hidden="true" />
                <span className="font-semibold">Licensed Therapists</span>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <BookNowButton
                variant="white"
                size="lg"
                text="Book This Service"
                defaultReason={`I'd like to book ${service.name}.`}
                className="shadow-2xl hover:scale-105 transition-transform duration-300"
              />
              <a
                href="tel:+13479970221"
                className="group inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md border-2 border-white text-white hover:bg-white hover:text-primary-700 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105 shadow-2xl"
              >
                <Phone size={20} className="group-hover:rotate-12 transition-transform" aria-hidden="true" />
                Call 347-997-0221
              </a>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={() => document.getElementById('about-service')?.scrollIntoView({ behavior: 'smooth' })}
          aria-label="Scroll to content"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-white/70 hover:text-accent-400 transition-colors duration-300 animate-bounce focus:outline-none"
        >
          <ChevronDown size={28} />
        </button>
      </section>

      {/* Main content */}
      <section id="about-service" className="py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">

          {/* Clinic location notice — only rendered when service.clinicNote is set */}
          {service.clinicNote && (
            <div className="mb-10 bg-amber-50 border-2 border-amber-200 rounded-2xl p-5 flex items-start gap-4">
              <div className="w-9 h-9 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin size={17} className="text-amber-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-amber-800 mb-1">Location Availability</p>
                <p className="text-sm text-amber-700 leading-relaxed">{service.clinicNote}</p>
              </div>
            </div>
          )}

          <div className="grid lg:grid-cols-3 gap-10">

            {/* LEFT: Main content (2/3) */}
            <div className="lg:col-span-2 space-y-12">

              {/* About this service */}
              <div>
                <h2 className="text-2xl font-bold text-primary-600 mb-5">About This Service</h2>
                <div className="space-y-4">
                  {service.fullDescription.map((paragraph, i) => (
                    <p key={i} className="text-gray-600 leading-relaxed">{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div>
                <h2 className="text-2xl font-bold text-primary-600 mb-6">Benefits</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {service.benefits.map((benefit) => (
                    <div key={benefit} className="flex items-start gap-3 bg-primary-50 rounded-xl p-4">
                      <CheckCircle2 size={18} className="text-primary-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm font-medium leading-snug">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Who is it for */}
              <div>
                <h2 className="text-2xl font-bold text-primary-600 mb-6">Who Can Benefit</h2>
                <ul className="space-y-3">
                  {service.whoIsItFor.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-accent-500 flex-shrink-0 mt-2" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* FAQs */}
              {service.faqs.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-primary-600 mb-6">Frequently Asked Questions</h2>
                  <div className="space-y-3">
                    {service.faqs.map((faq) => (
                      <FAQItem key={faq.question} q={faq.question} a={faq.answer} />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT: Sidebar (1/3) */}
            <div className="space-y-6">

              {/* Quick info card */}
              <div className="sticky top-28">
                <div className="bg-primary-50 border border-primary-100 rounded-2xl p-6 mb-6">
                  <h3 className="text-lg font-bold text-primary-600 mb-5">Quick Information</h3>
                  <ul className="space-y-4 mb-6">
                    <li className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Clock size={15} className="text-primary-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Session Duration</p>
                        <p className="text-sm font-semibold text-gray-800">{service.duration}</p>
                      </div>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Shield size={15} className="text-primary-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Insurance</p>
                        <p className="text-sm font-semibold text-gray-800">
                          {service.insuranceNote ? 'Coverage May Vary' : 'Medicare & Most Plans'}
                        </p>
                      </div>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin size={15} className="text-primary-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Available</p>
                        <p className="text-sm font-semibold text-gray-800">
                          {service.clinicNote ? 'Midtown Manhattan Only' : 'In-Home + All 3 Clinics'}
                        </p>
                      </div>
                    </li>
                  </ul>

                  {service.insuranceNote && (
                    <p className="text-xs text-gray-500 leading-relaxed mb-4 bg-white border border-primary-100 rounded-lg p-3">
                      {service.insuranceNote}
                    </p>
                  )}

                  <BookNowButton
                    variant="primary"
                    size="md"
                    defaultReason={`I'd like to book ${service.name}.`}
                    className="w-full justify-center mb-3"
                  />
                  <a
                    href="tel:+13479970221"
                    className="flex items-center justify-center gap-2 text-primary-600 text-sm font-medium hover:text-primary-500 transition-colors"
                  >
                    <Phone size={14} />
                    Call to schedule: 347-997-0221
                  </a>
                </div>

                {/* Related services */}
                {related.length > 0 && (
                  <div className="bg-white border border-gray-200 rounded-2xl p-6">
                    <h3 className="text-base font-bold text-gray-900 mb-4">Related Services</h3>
                    <ul className="space-y-2">
                      {related.map((s) => {
                        const Icon = CATEGORY_ICONS[s.category]
                        return (
                          <li key={s.slug}>
                            <Link
                              href={`/services/${s.slug}`}
                              className="flex items-center gap-3 p-3 rounded-lg hover:bg-primary-50 hover:text-primary-600 transition-colors group"
                            >
                              <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary-100 transition-colors">
                                <Icon size={14} className="text-gray-500 group-hover:text-primary-600" />
                              </div>
                              <span className="text-sm font-medium text-gray-700 group-hover:text-primary-600 transition-colors leading-snug">
                                {s.name}
                              </span>
                              <ArrowRight size={13} className="ml-auto text-gray-300 group-hover:text-primary-400 flex-shrink-0" />
                            </Link>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-primary-600 text-white py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to start your recovery?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Our licensed therapists will come directly to your home. Book a free consultation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <BookNowButton variant="white" size="lg" text="Book Free Consultation" />
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/70 text-white hover:bg-white hover:text-primary-600 font-semibold px-8 py-4 rounded-lg transition-all"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
