'use client'

import Link from 'next/link'

const PROVIDERS = [
  { name: 'United Healthcare',         logo: '/insurance/United Healthcare.jpeg' },
  { name: 'A UnitedHealthCare Company', logo: '/insurance/A UnitedHealthCare Company.jpeg' },
  { name: 'Aetna',               logo: '/insurance/aetna-aetna.png' },
  { name: 'Aetna International', logo: '/insurance/aetna international.png' },
  { name: 'Cigna',               logo: '/insurance/cigna.png' },
  { name: 'Humana',              logo: '/insurance/humana.png' },
  { name: 'Medicare Advantage',  logo: '/insurance/medicare advantage.png' },
  { name: 'Medicare Supplement', logo: '/insurance/medicare supplement.png' },
  { name: 'Medicare Queen',      logo: '/insurance/medicare queen.png' },
  { name: 'Emblem Health GHI',   logo: '/insurance/emblem health ghi health.png' },
  { name: 'Emblem Health Senior',logo: '/insurance/emblem health senior.png' },
  { name: 'Empire NYSHIP',       logo: '/insurance/empire nyship.png' },
  { name: 'NY Empire BCBS',      logo: '/insurance/ny empire bcbs.png' },
  { name: 'Oxford Health',       logo: '/insurance/oxford health insurance.png' },
  { name: 'Global Excel',        logo: '/insurance/global excel.png' },
  { name: 'Kaiser Permanente',   logo: '/insurance/kaiser permanente.png' },
  { name: 'Meritain Health',     logo: '/insurance/meritain health.png' },
  { name: 'American Transit',    logo: '/insurance/american transit.png' },
  { name: 'NY PIP',              logo: '/insurance/ny pip.png' },
  { name: 'NYCE PPO Plan',       logo: '/insurance/nyce ppo plan.png' },
  { name: 'Progressive No-Fault',logo: '/insurance/progressive no fault.png' },
]

const TICKER_ITEMS = [...PROVIDERS, ...PROVIDERS]

export default function InsuranceCarousel() {
  return (
    <section className="bg-white border-y border-gray-100 py-10 md:py-12 overflow-hidden" aria-label="Insurance providers accepted">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 text-center mb-8">
        <p className="text-xs font-bold text-accent-700 uppercase tracking-widest mb-2">
          Trusted Partners
        </p>
        <h2 className="text-2xl md:text-3xl font-bold text-primary-700">
          We Accept Most Major Insurance
        </h2>
        <p className="text-gray-500 text-sm mt-2">
          Quality care shouldn&apos;t be out of reach — we work with your provider.
        </p>
      </div>

      {/* Ticker track */}
      <div className="relative w-full overflow-hidden">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-28 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" aria-hidden="true" />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-28 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" aria-hidden="true" />

        <div className="flex animate-ticker w-max items-center" aria-hidden="true">
          {TICKER_ITEMS.map((provider, i) => (
            <div
              key={`${provider.name}-${i}`}
              className="group flex-shrink-0 mx-6 md:mx-10 flex items-center justify-center h-14 md:h-16"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={provider.logo}
                alt={provider.name}
                className="h-full w-auto max-w-[120px] md:max-w-[150px] object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Accessible list */}
      <ul className="sr-only">
        {PROVIDERS.map((p) => <li key={p.name}>{p.name}</li>)}
      </ul>

      {/* Footer CTA */}
      <div className="max-w-7xl mx-auto px-4 text-center mt-8">
        <p className="text-sm text-gray-500">
          Don&apos;t see your insurance?{' '}
          <Link href="/#contact" className="text-primary-600 font-semibold hover:text-accent-500 transition-colors">
            Contact us to verify coverage →
          </Link>
        </p>
      </div>
    </section>
  )
}
