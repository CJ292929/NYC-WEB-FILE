'use client'

import { Phone, Calendar, Shield } from 'lucide-react'
import BookNowButton from '@/components/shared/BookNowButton'

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-primary-900">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-primary opacity-90" />
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1920&q=80')] bg-cover bg-center opacity-20" />

      <div className="container-max relative z-10 py-32 lg:py-40">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-accent-400 animate-pulse" />
            Now Accepting New Patients — All 5 NYC Boroughs
          </div>

          <h1 className="mb-6 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            Reclaim Comfort,
            <br />
            Restore Confidence,
            <br />
            <span className="text-accent-300">Move Without Limits.</span>
          </h1>

          <p className="mb-8 text-lg text-white/80 max-w-2xl">
            Expert physical therapy delivered to your home or at one of our 3 NYC clinics.
            Medicare & most insurances accepted. Book your appointment in minutes.
          </p>

          {/* Trust Badges */}
          <div className="mb-10 flex flex-wrap gap-4">
            {[
              { icon: Shield, text: 'Medicare & Insurance Accepted' },
              { icon: Calendar, text: 'Same-Week Appointments Available' },
              { icon: Phone, text: 'No Referral Required' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-sm text-white/90">
                <Icon className="h-4 w-4 text-accent-300" />
                {text}
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <BookNowButton size="lg" />
            <a
              href="tel:+13479970221"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-white/40 px-8 py-4 text-base font-semibold text-white transition-all hover:border-white hover:bg-white/10"
            >
              <Phone className="h-5 w-5" />
              Call 347-997-0221
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
