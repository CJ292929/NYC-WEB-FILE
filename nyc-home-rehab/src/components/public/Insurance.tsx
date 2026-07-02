import { CheckCircle, Phone } from 'lucide-react'
import { insuranceProviders } from '@/data/insuranceProviders'

const HIGHLIGHTS = [
  'Medicare Part A & B accepted',
  'Most commercial insurance plans',
  'Out-of-network billing available',
  'Direct Access — no referral required',
  'Transparent cost estimates upfront',
  'Flexible payment plans available',
]

export default function Insurance() {
  return (
    <section id="insurance" className="section-padding bg-muted">
      <div className="container-max">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-accent-500 mb-3">
            Insurance
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary-500 mb-4">
            We Accept Your Insurance
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
            Quality care shouldn&apos;t be out of reach. We work with most major insurance
            providers in New York — our team verifies your benefits before your first visit.
          </p>
        </div>

        {/* Highlights */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-12 max-w-4xl mx-auto">
          {HIGHLIGHTS.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-foreground">
              <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-success" />
              {item}
            </li>
          ))}
        </ul>

        {/* Logo grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {insuranceProviders.map((provider) => (
            <div
              key={provider.name}
              className="bg-white rounded-xl p-5 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex items-center justify-center h-24 md:h-28 group border border-border hover:border-accent-300"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={provider.logo}
                alt={provider.name}
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Don&apos;t see your insurance provider?
          </p>
          <a
            href="tel:+13479970221"
            className="inline-flex items-center gap-2 btn-primary"
          >
            <Phone className="h-4 w-4" />
            Call 347-997-0221 to verify coverage
          </a>
        </div>

      </div>
    </section>
  )
}
