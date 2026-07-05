'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Clock, Navigation, Building2 } from 'lucide-react'
import BookNowButton from '@/components/BookNowButton'
import { CLINIC_LOCATIONS } from '@/data/locations'
import PageHero from '@/components/PageHero'

export default function ClinicsClient() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <PageHero
        badge="LOCATIONS"
        heading="Our Clinic Locations"
        description="Three conveniently located clinics across NYC — Midtown Manhattan, Woodside Queens, and Astoria/LIC — open 7 days a week."
      />

      {/* Locations */}
      <section className="py-20 px-4 md:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto space-y-10">
          {CLINIC_LOCATIONS.map((location, i) => (
            <motion.div
              key={location.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg"
            >
              <div className="grid lg:grid-cols-2">
                {/* Image / Map placeholder */}
                <div className="h-64 lg:h-auto bg-primary-600 relative overflow-hidden min-h-[260px] flex items-center justify-center">
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3Ccircle cx='13' cy='13' r='3'/%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                  />
                  <div className="text-center z-10 px-6">
                    <Building2 size={64} className="text-white/30 mx-auto mb-4" />
                    <p className="text-white/70 text-sm">Clinic photo coming soon</p>
                  </div>
                  <div className="absolute bottom-4 left-4 bg-white/90 rounded-xl px-3 py-1.5">
                    <span className="text-primary-600 font-bold text-sm">{location.name}</span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-8 lg:p-10">
                  <h2 className="text-2xl md:text-3xl font-bold text-primary-600 mb-2">{location.name}</h2>
                  <p className="text-gray-600 mb-6 leading-relaxed">{location.description}</p>

                  <div className="space-y-4 mb-6">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin size={15} className="text-primary-600" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Address</p>
                        <p className="text-sm text-gray-600">{location.address}</p>
                        <p className="text-sm text-gray-600">{location.city}, {location.state} {location.zip}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Phone size={15} className="text-primary-600" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Phone</p>
                        <a href="tel:+13479970221" className="text-sm text-primary-600 hover:underline">{location.phone}</a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Clock size={15} className="text-primary-600" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Hours</p>
                        {location.hours.map((h) => (
                          <p key={h} className="text-sm text-gray-600">{h}</p>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Services */}
                  <div className="mb-6">
                    <p className="text-xs uppercase font-semibold text-gray-400 tracking-widest mb-2">Services at this location</p>
                    <div className="flex flex-wrap gap-1.5">
                      {location.services.map((s) => (
                        <span key={s} className="text-xs bg-primary-50 text-primary-600 font-medium px-2.5 py-1 rounded-full">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={location.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 text-sm"
                    >
                      <Navigation size={14} />
                      Get Directions
                    </a>
                    <BookNowButton size="sm" variant="primary" text="Book at This Location" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Also offer in-home */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Prefer to be seen at home?
          </h2>
          <p className="text-gray-600 mb-6">
            We also offer full physical therapy services delivered directly to your home across all
            five NYC boroughs. No transportation required.
          </p>
          <a
            href="/locations/in-home"
            className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Learn About In-Home Services
          </a>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-600 text-white py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to visit us?</h2>
          <p className="text-white/80 text-lg mb-8">
            Book your appointment at any of our three clinic locations. Walk-ins welcome for
            consultations when schedule allows.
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
