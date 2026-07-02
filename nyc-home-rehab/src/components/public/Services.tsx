import { Activity, Hand, MessageCircle, Heart, Stethoscope, Brain, Dumbbell, Home, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const SERVICES = [
  { name: 'Physical Therapy', description: 'Post-surgical and orthopedic rehabilitation tailored to your recovery goals.', icon: Activity, slug: 'physical-therapy' },
  { name: 'Occupational Therapy', description: 'Regain independence in daily living activities after illness or injury.', icon: Hand, slug: 'occupational-therapy' },
  { name: 'Speech Therapy', description: 'Treatment for speech, language, and swallowing disorders.', icon: MessageCircle, slug: 'speech-therapy' },
  { name: 'Home Health Aide', description: 'Personal care and daily living assistance in the comfort of your home.', icon: Heart, slug: 'home-health-aide' },
  { name: 'Skilled Nursing', description: 'Medical care, wound care, and health monitoring by licensed nurses.', icon: Stethoscope, slug: 'skilled-nursing' },
  { name: 'Neurological Rehab', description: 'Specialized care for stroke, TBI, Parkinson\'s, and MS recovery.', icon: Brain, slug: 'neurological-rehab' },
  { name: 'Sports Rehabilitation', description: 'Return-to-sport programs and performance optimization for athletes.', icon: Dumbbell, slug: 'sports-rehabilitation' },
  { name: 'In-Home PT', description: 'Full physical therapy services delivered directly to your residence.', icon: Home, slug: 'in-home-pt' },
]

export default function Services() {
  return (
    <section id="services" className="section-padding bg-muted">
      <div className="container-max">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-accent-500">What We Offer</p>
          <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl">
            Comprehensive <span className="text-gradient">Therapy Services</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            From post-surgical recovery to chronic pain management, our licensed therapists bring expert care to you.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.slug}
                className="card group hover:border-accent-300 hover:shadow-md transition-all"
              >
                <div className="mb-4 inline-flex rounded-lg bg-accent-50 p-3 text-accent-500 group-hover:bg-accent-500 group-hover:text-white transition-colors">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-base font-bold text-foreground">{service.name}</h3>
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </div>
            )
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/book"
            className="inline-flex items-center gap-2 text-accent-500 font-semibold hover:text-accent-600 transition-colors"
          >
            Book any of these services online
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
