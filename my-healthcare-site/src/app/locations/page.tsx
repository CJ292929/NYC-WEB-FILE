import type { Metadata } from 'next'
import Link from 'next/link'
import { Building2, Home, ArrowRight, Phone, MapPin } from 'lucide-react'
import BookNowButton from '@/components/BookNowButton'
import PageHero from '@/components/PageHero'

export const metadata: Metadata = {
  title: 'Our Locations | NYC Home Rehab Physical Therapy',
  description:
    'Visit NYC Home Rehab PT at our 3 clinic locations in Midtown Manhattan, Woodside, and Astoria — or we come to you anywhere in all 5 NYC boroughs. Call 347-997-0221.',
}

const LOCATION_OPTIONS = [
  {
    icon: Building2,
    title: 'Clinic Locations',
    subtitle: '3 convenient NYC locations',
    description:
      'Visit one of our three fully equipped physical therapy clinics in Midtown Manhattan, Woodside (Queens), and Astoria / LIC. Open 7 days a week with early morning and evening appointments.',
    href: '/locations/clinics',
    cta: 'View Our Clinics',
    highlights: [
      'Midtown Manhattan — 25 W 45th St, Suite 507',
      'Woodside, Queens — 41-35 67th St, 1st Floor',
      'Astoria / LIC — 23-08 30th Ave',
    ],
    color: 'bg-primary-50 border-primary-200',
    iconColor: 'text-primary-600',
    iconBg: 'bg-primary-100',
  },
  {
    icon: Home,
    title: 'In-Home Services',
    subtitle: 'We come to you — all 5 boroughs',
    description:
      'Our licensed therapists travel to your home with all necessary equipment, delivering one-on-one care wherever you are in New York City. No transportation, no waiting rooms.',
    href: '/locations/in-home',
    cta: 'Learn About In-Home PT',
    highlights: [
      'Manhattan, Brooklyn & Queens',
      'The Bronx & Staten Island',
      'Flexible scheduling — early mornings & evenings',
    ],
    color: 'bg-accent-50 border-accent-200',
    iconColor: 'text-accent-600',
    iconBg: 'bg-accent-100',
  },
]

export default function LocationsPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="h-20" aria-hidden />

      {/* Hero */}
      <PageHero
        badge="LOCATIONS"
        heading="Find Us Across NYC"
        description="Three clinic locations across New York City — or our therapists come directly to you anywhere in all five boroughs."
      />

      {/* Options */}
      <section className="py-20 px-4 md:px-8 bg-gray-50">
        <div className="max-w-5xl mx-auto space-y-8">
          {LOCATION_OPTIONS.map((opt) => {
            const Icon = opt.icon
            return (
              <div
                key={opt.title}
                className={`rounded-3xl border-2 p-8 md:p-10 ${opt.color}`}
              >
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 ${opt.iconBg}`}
                  >
                    <Icon size={28} className={opt.iconColor} aria-hidden />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs uppercase font-semibold tracking-widest text-gray-600 mb-1">
                      {opt.subtitle}
                    </p>
                    <h2 className="text-2xl md:text-3xl font-bold text-primary-700 mb-3">
                      {opt.title}
                    </h2>
                    <p className="text-gray-600 leading-relaxed mb-5">{opt.description}</p>
                    <ul className="space-y-1.5 mb-6">
                      {opt.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-center gap-2 text-sm text-gray-700 font-medium"
                        >
                          <MapPin size={13} className="text-accent-500 flex-shrink-0" aria-hidden />
                          {h}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={opt.href}
                      className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
                    >
                      {opt.cta}
                      <ArrowRight size={16} aria-hidden />
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-600 text-white py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to book your appointment?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Clinic or in-home — we have an option that works for you. Free consultation available.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <BookNowButton variant="white" size="lg" text="Book Appointment" />
            <a
              href="tel:+13479970221"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/70 text-white hover:bg-white hover:text-primary-600 font-semibold px-8 py-4 text-lg rounded-lg transition-all duration-200"
            >
              <Phone size={18} aria-hidden />
              Call 347-997-0221
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
