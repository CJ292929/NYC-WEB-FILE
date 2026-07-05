'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Target, Users, BookOpen, CheckCircle2, ArrowRight } from 'lucide-react'
import BookNowButton from '@/components/BookNowButton'
import PageHero from '@/components/PageHero'

const SUB_PAGES = [
  {
    icon: Target,
    title: 'Mission & Vision',
    description: 'Our purpose, values, and the care philosophy that drives every decision we make.',
    href: '/about/mission-vision',
    cta: 'Read Our Mission',
  },
  {
    icon: Users,
    title: 'Meet Our Therapists',
    description:
      '16+ licensed PTs and specialists committed to your recovery across Manhattan, Brooklyn, and Queens.',
    href: '/about/therapists',
    cta: 'Meet the Team',
  },
  {
    icon: BookOpen,
    title: 'Health Blog',
    description:
      'Expert recovery guides, health tips, and wellness insights from our licensed therapists.',
    href: '/about/blogs',
    cta: 'Read the Blog',
  },
]

const HIGHLIGHTS = [
  'Founded in 2025 by Dr. Jerome T. Rivera Jr., PT, DPT',
  'Serving Manhattan, Brooklyn & Queens — in-home and in-clinic',
  '15+ licensed physical therapists on staff',
  'Medicare & most commercial insurance accepted',
  'No referral needed — Direct Access PT in New York State',
  '3 NYC clinic locations: Midtown, Woodside & Astoria',
]

export default function AboutClient() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <PageHero
        badge="ABOUT US"
        heading="About NYC Home Rehab PT"
        description="Expert, compassionate physical therapy — delivered wherever you are across New York City."
        image="/images/About%20NYC%20Home%20Rehab%20PT.png"
        imagePosition="center 22%"
      />

      {/* Our Story */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            {/* Portrait */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5]">
              <Image
                src="/images/therapists/jerome-rivera.jpeg"
                alt="Dr. Jerome T. Rivera Jr., PT, DPT — Founder of NYC Home Rehab Physical Therapy"
                fill
                quality={90}
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-primary-900 via-primary-900/80 to-transparent">
                <p className="text-white font-bold text-lg leading-tight">
                  Dr. Jerome T. Rivera Jr.
                </p>
                <p className="text-accent-400 text-xs font-semibold uppercase tracking-wider mt-0.5">
                  PT, DPT • Founder
                </p>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-5">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-700">Our Story</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                NYC Home Rehab Physical Therapy PLLC was founded in 2025 by{' '}
                <strong className="text-primary-700">Dr. Jerome T. Rivera Jr., PT, DPT</strong> with
                a single mission: to remove every barrier between New Yorkers and world-class
                rehabilitation care.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Whether you need therapy at home, in one of our three NYC clinics, or via telehealth,
                our team of 15+ licensed professionals delivers expert, compassionate care tailored to
                your condition and recovery goals.
              </p>

              <ul className="space-y-2.5 pt-1">
                {HIGHLIGHTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-primary-700 font-medium"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-accent-500 flex-shrink-0"
                      aria-hidden
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <BookNowButton size="md" variant="primary" text="Book Free Consultation" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Explore sub-pages */}
      <section className="py-20 px-4 md:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary-700 mb-4">Explore More</h2>
            <p className="text-gray-600 text-lg max-w-xl mx-auto">
              Learn about our mission, meet our team, or read expert health guides from our
              therapists.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {SUB_PAGES.map((page, i) => {
              const Icon = page.icon
              return (
                <motion.div
                  key={page.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <Link
                    href={page.href}
                    className="group flex flex-col h-full bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 hover:border-accent-200"
                  >
                    <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-accent-50 transition-colors">
                      <Icon
                        size={22}
                        className="text-primary-600 group-hover:text-accent-500 transition-colors"
                        aria-hidden
                      />
                    </div>
                    <h3 className="text-xl font-bold text-primary-700 mb-3 group-hover:text-accent-600 transition-colors">
                      {page.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-5">
                      {page.description}
                    </p>
                    <div className="flex items-center gap-1.5 text-primary-600 font-semibold text-sm group-hover:gap-3 transition-all">
                      {page.cta}
                      <ArrowRight size={14} aria-hidden />
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-600 text-white py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to start your recovery?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Book a free consultation — no referral needed, no obligation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <BookNowButton variant="white" size="lg" text="Book Free Consultation" />
            <a
              href="tel:+13479970221"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/70 text-white hover:bg-white hover:text-primary-600 font-semibold px-8 py-4 text-lg rounded-lg transition-all duration-200"
            >
              Call 347-997-0221
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
