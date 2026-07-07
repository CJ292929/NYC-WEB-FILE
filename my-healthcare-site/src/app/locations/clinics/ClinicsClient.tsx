'use client'

import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Clock, Navigation, Building2, Home } from 'lucide-react'
import BookNowButton from '@/components/BookNowButton'
import { CLINIC_LOCATIONS } from '@/data/locations'
import PageHero from '@/components/PageHero'

const midtown = CLINIC_LOCATIONS.find(l => l.id === 'midtown-manhattan')!
const woodside = CLINIC_LOCATIONS.find(l => l.id === 'woodside-queens')!
const astoria  = CLINIC_LOCATIONS.find(l => l.id === 'astoria-lic')!

const DOT_BG = `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3Ccircle cx='13' cy='13' r='3'/%3E%3C/g%3E%3C/svg%3E")`

function CardLeft({ label, sublabel, Icon }: { label: string; sublabel?: string; Icon?: LucideIcon }) {
  const IconComp = Icon ?? Building2
  return (
    <div className="h-64 lg:h-auto bg-primary-600 relative overflow-hidden min-h-[260px] flex items-center justify-center">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: DOT_BG }} />
      <div className="text-center z-10 px-6">
        <IconComp size={64} className="text-white/30 mx-auto mb-4" />
        <p className="text-white/70 text-sm">Clinic photo coming soon</p>
      </div>
      <div className="absolute bottom-4 left-4 bg-white/90 rounded-xl px-3 py-1.5">
        <span className="text-primary-600 font-bold text-sm">{label}</span>
        {sublabel && <p className="text-primary-500 text-xs font-medium">{sublabel}</p>}
      </div>
    </div>
  )
}

function InfoRow({ Icon, label, children }: { Icon: LucideIcon; label: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-9 h-9 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
        <Icon size={15} className="text-primary-600" />
      </div>
      <div>
        <p className="text-sm font-semibold text-gray-900">{label}</p>
        {children}
      </div>
    </div>
  )
}

function ServiceTags({ services }: { services: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {services.map(s => (
        <span key={s} className="text-xs bg-primary-50 text-primary-600 font-medium px-2.5 py-1 rounded-full">{s}</span>
      ))}
    </div>
  )
}

export default function ClinicsClient() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <PageHero
        badge="LOCATIONS"
        heading="Our Clinic Locations"
        description="Serving Manhattan, Queens, and Brooklyn through outpatient clinics and in-home physical therapy. Don't see your area? Give us a call—we may still be able to serve your location."
      />

      {/* Cards */}
      <section className="py-20 px-4 md:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto space-y-10">

          {/* ── 1. Midtown Manhattan ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl overflow-hidden shadow-lg"
          >
            <div className="grid lg:grid-cols-2">
              <CardLeft label={midtown.name} />
              <div className="p-8 lg:p-10">
                <h2 className="text-2xl md:text-3xl font-bold text-primary-600 mb-2">{midtown.name}</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">{midtown.description}</p>
                <div className="space-y-4 mb-6">
                  <InfoRow Icon={MapPin} label="Address">
                    <p className="text-sm text-gray-600">{midtown.address}</p>
                    <p className="text-sm text-gray-600">{midtown.city}, {midtown.state} {midtown.zip}</p>
                  </InfoRow>
                  <InfoRow Icon={Phone} label="Phone">
                    <a href="tel:+13479970221" className="text-sm text-primary-600 hover:underline">{midtown.phone}</a>
                  </InfoRow>
                  <InfoRow Icon={Clock} label="Hours">
                    {midtown.hours.map(h => <p key={h} className="text-sm text-gray-600">{h}</p>)}
                  </InfoRow>
                </div>
                <div className="mb-6">
                  <p className="text-xs uppercase font-semibold text-gray-400 tracking-widest mb-2">Services at this location</p>
                  <ServiceTags services={midtown.services} />
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={midtown.mapUrl}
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

          {/* ── 2. Queens (Woodside + Astoria/LIC combined) ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-3xl overflow-hidden shadow-lg"
          >
            <div className="grid lg:grid-cols-2">
              <CardLeft label="Queens" />
              <div className="p-8 lg:p-10">
                <h2 className="text-2xl md:text-3xl font-bold text-primary-600 mb-2">Queens</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Serving patients across Queens through our Woodside and Astoria / Long Island City clinics. We provide comprehensive outpatient physical therapy with convenient access to both locations.
                </p>

                {/* Woodside */}
                <div className="mb-6 pb-6 border-b border-gray-100">
                  <h3 className="text-base font-bold text-gray-800 mb-3">Woodside Clinic</h3>
                  <div className="space-y-3 mb-3">
                    <InfoRow Icon={MapPin} label="Address">
                      <p className="text-sm text-gray-600">{woodside.address}</p>
                      <p className="text-sm text-gray-600">{woodside.city}, {woodside.state} {woodside.zip}</p>
                    </InfoRow>
                    <InfoRow Icon={Phone} label="Phone">
                      <a href="tel:+13479970221" className="text-sm text-primary-600 hover:underline">{woodside.phone}</a>
                    </InfoRow>
                    <InfoRow Icon={Clock} label="Office Hours">
                      {woodside.hours.map(h => <p key={h} className="text-sm text-gray-600">{h}</p>)}
                    </InfoRow>
                  </div>
                  <p className="text-xs uppercase font-semibold text-gray-400 tracking-widest mb-2 mt-3">Available Services</p>
                  <ServiceTags services={woodside.services} />
                  <a
                    href={woodside.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-3 text-sm font-semibold text-primary-600 hover:underline"
                  >
                    <Navigation size={13} />
                    Get Directions
                  </a>
                </div>

                {/* Astoria/LIC */}
                <div className="mb-6">
                  <h3 className="text-base font-bold text-gray-800 mb-3">Astoria / Long Island City Clinic</h3>
                  <div className="space-y-3 mb-3">
                    <InfoRow Icon={MapPin} label="Address">
                      <p className="text-sm text-gray-600">{astoria.address}</p>
                      <p className="text-sm text-gray-600">{astoria.city}, {astoria.state} {astoria.zip}</p>
                    </InfoRow>
                    <InfoRow Icon={Phone} label="Phone">
                      <a href="tel:+13479970221" className="text-sm text-primary-600 hover:underline">{astoria.phone}</a>
                    </InfoRow>
                    <InfoRow Icon={Clock} label="Office Hours">
                      {astoria.hours.map(h => <p key={h} className="text-sm text-gray-600">{h}</p>)}
                    </InfoRow>
                  </div>
                  <p className="text-xs uppercase font-semibold text-gray-400 tracking-widest mb-2 mt-3">Available Services</p>
                  <ServiceTags services={astoria.services} />
                  <a
                    href={astoria.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-3 text-sm font-semibold text-primary-600 hover:underline"
                  >
                    <Navigation size={13} />
                    Get Directions
                  </a>
                </div>

                <BookNowButton size="sm" variant="primary" text="Book at This Location" />
              </div>
            </div>
          </motion.div>

          {/* ── 3. Brooklyn (In-Home) ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-3xl overflow-hidden shadow-lg"
          >
            <div className="grid lg:grid-cols-2">
              <CardLeft label="Brooklyn" sublabel="In-Home Physical Therapy" Icon={Home} />
              <div className="p-8 lg:p-10">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h2 className="text-2xl md:text-3xl font-bold text-primary-600">Brooklyn</h2>
                  <span className="text-xs bg-accent-50 text-accent-700 font-semibold px-3 py-1 rounded-full border border-accent-200">
                    In-Home Physical Therapy
                  </span>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  We currently provide in-home physical therapy services throughout Williamsburg, Brooklyn. Our licensed physical therapists travel directly to patients' homes for personalized rehabilitation and recovery.
                </p>
                <div className="space-y-4 mb-6">
                  <InfoRow Icon={Home} label="Service Type">
                    <p className="text-sm text-gray-600">In-Home Physical Therapy</p>
                  </InfoRow>
                  <InfoRow Icon={MapPin} label="Coverage Area">
                    <p className="text-sm text-gray-600">Williamsburg, Brooklyn</p>
                  </InfoRow>
                  <InfoRow Icon={Phone} label="Phone">
                    <a href="tel:+13479970221" className="text-sm text-primary-600 hover:underline">(347) 997-0221</a>
                  </InfoRow>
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

      {/* In-home promo */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Prefer to be seen at home?
          </h2>
          <p className="text-gray-600 mb-6">
            We also offer full physical therapy services delivered directly to your home across Manhattan, Brooklyn, and Queens. No transportation required.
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
            Book your appointment at any of our clinic locations or schedule in-home care. Walk-ins welcome for consultations when schedule allows.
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
