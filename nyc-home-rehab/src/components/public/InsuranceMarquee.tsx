'use client'

import Link from 'next/link'
import { insuranceProviders } from '@/data/insuranceProviders'

// Duplicate so translateX(-50%) creates a seamless loop
const TICKER_ITEMS = [...insuranceProviders, ...insuranceProviders]

export default function InsuranceMarquee() {
  return (
    <section
      className="bg-white border-y border-border py-10 md:py-14 overflow-hidden"
      aria-label="Accepted insurance providers"
    >
      {/* Header */}
      <div className="container-max text-center mb-8 md:mb-10">
        <p className="text-xs font-bold uppercase tracking-widest text-accent-500 mb-2">
          Trusted Partners
        </p>
        <h2 className="text-2xl md:text-3xl font-extrabold text-primary-500 mb-2">
          We Accept Most Major Insurance
        </h2>
        <p className="text-sm md:text-base text-muted-foreground">
          Quality care shouldn&apos;t be out of reach — we work directly with your provider.
        </p>
      </div>

      {/* Marquee track */}
      <div className="marquee-container relative w-full overflow-hidden">
        <div
          className="flex animate-marquee w-max items-center"
          aria-hidden="true"
        >
          {TICKER_ITEMS.map((provider, i) => (
            <div
              key={`${provider.name}-${i}`}
              className="group flex-shrink-0 mx-8 md:mx-12 flex items-center justify-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={provider.logo}
                alt={provider.name}
                className="h-14 md:h-16 lg:h-20 w-32 md:w-40 lg:w-48 object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Accessible list for screen readers */}
      <ul className="sr-only">
        {insuranceProviders.map((p) => (
          <li key={p.name}>{p.name}</li>
        ))}
      </ul>

      {/* Footer CTA */}
      <div className="container-max text-center mt-8 md:mt-10">
        <p className="text-sm text-muted-foreground">
          Don&apos;t see your insurance?{' '}
          <Link
            href="tel:+13479970221"
            className="font-semibold text-primary-500 hover:text-accent-500 transition-colors"
          >
            Call us to verify coverage →
          </Link>
        </p>
      </div>
    </section>
  )
}
