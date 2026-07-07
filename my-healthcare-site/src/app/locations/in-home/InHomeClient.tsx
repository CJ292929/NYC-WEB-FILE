'use client'

import { motion } from 'framer-motion'
import { Home, CheckCircle2, Phone, Shield, Star, Clock, MapPin, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import BookNowButton from '@/components/BookNowButton'
import { IN_HOME_SERVICE_AREAS } from '@/data/locations'
import PageHero from '@/components/PageHero'

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Book a Free Consultation',
    description:
      'Call us or use our online booking form. We\'ll confirm your appointment within 24 hours and verify your insurance benefits.',
  },
  {
    step: '02',
    title: 'We Come to You',
    description:
      'Your licensed therapist arrives at your home with all necessary equipment at your scheduled time — across Manhattan, Brooklyn, and Queens.',
  },
  {
    step: '03',
    title: 'Personalized Treatment',
    description:
      'Your therapist conducts a thorough evaluation and begins treatment during the first visit, tailored to your specific condition and goals.',
  },
  {
    step: '04',
    title: 'Ongoing Progress',
    description:
      'Regular sessions build on each other. Your program is updated as you improve, keeping you on track toward full recovery.',
  },
]

const BENEFITS = [
  { icon: Home, title: 'No Transportation Needed', description: 'Save time and energy — especially important right after surgery or during pain flares.' },
  { icon: Star, title: 'One-on-One Attention', description: 'Your therapist is 100% focused on you for the entire session. No shared attention.' },
  { icon: CheckCircle2, title: 'Real-World Training', description: 'Practice transfers, stairs, and mobility tasks in your actual home environment.' },
  { icon: Shield, title: 'Insurance Covered', description: 'Medicare and most private insurance plans cover in-home physical therapy.' },
  { icon: Clock, title: 'Flexible Scheduling', description: 'Early mornings and evenings available. We fit your life, not the other way around.' },
  { icon: MapPin, title: 'Manhattan, Brooklyn & Queens', description: 'Manhattan, Brooklyn, and Queens — all served with in-home PT.' },
]

const FAQS = [
  {
    q: 'Do I need a doctor\'s referral for in-home PT?',
    a: 'In New York State, you can see a physical therapist directly without a referral (direct access). However, some insurance plans may require one for coverage. We\'ll verify your specific benefits before your first visit.',
  },
  {
    q: 'Does Medicare cover in-home physical therapy?',
    a: 'Medicare Part A covers home health services, including PT, for patients who are homebound and have a physician\'s order. Medicare Part B may cover outpatient PT services. We help you navigate which coverage applies to your situation.',
  },
  {
    q: 'What does the therapist bring to the session?',
    a: 'Your therapist brings all necessary equipment — resistance bands, exercise tools, measurement devices, and any modality equipment needed for your treatment. You don\'t need to provide anything.',
  },
  {
    q: 'How long are sessions and how often will I need them?',
    a: 'Sessions are typically 45–60 minutes. Most patients benefit from 2–3 sessions per week initially, tapering to 1–2 per week as they improve. Your therapist will recommend a frequency based on your specific needs and goals.',
  },
  {
    q: 'Is in-home PT as effective as clinic PT?',
    a: 'Research consistently shows in-home PT produces equivalent or better outcomes compared to clinic-based care for most conditions. The real-world training environment and reduced transportation stress are significant advantages.',
  },
]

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
        <ChevronDown size={18} className={`flex-shrink-0 text-gray-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4">{a}</div>
      )}
    </div>
  )
}

export default function InHomeClient() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <PageHero
        badge="IN-HOME SERVICES"
        heading={
          <>
            We Bring Physical Therapy{' '}
            <br className="hidden md:block" />
            <span className="text-accent-300">Directly to You</span>
          </>
        }
        description="Expert, licensed physical therapists travel to your home across Manhattan, Brooklyn, and Queens. No transportation. No waiting rooms. Just exceptional one-on-one care."
        cta={
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <BookNowButton variant="white" size="lg" text="Schedule In-Home Visit" />
            <a
              href="tel:+13479970221"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/70 text-white hover:bg-white hover:text-primary-600 font-semibold px-8 py-4 rounded-lg transition-all"
            >
              <Phone size={18} />
              Call 347-997-0221
            </a>
          </div>
        }
      />

      {/* How it works */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-600 rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
              <span className="w-2 h-2 bg-primary-600 rounded-full" />
              Simple Process
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How In-Home PT <span className="text-gradient">Works</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative"
              >
                <div className="bg-primary-50 rounded-2xl p-6">
                  <div className="text-4xl font-black text-primary-300 mb-3">{step.step}</div>
                  <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                </div>
                {i < HOW_IT_WORKS.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 text-primary-200 text-2xl font-light">›</div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 md:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-gradient">In-Home PT</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map((benefit, i) => {
              const Icon = benefit.icon
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-100"
                >
                  <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center mb-4">
                    <Icon size={22} className="text-primary-600" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Service areas */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Service Areas Across <span className="text-gradient">NYC</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We proudly serve patients throughout New York City. Don't see your neighborhood? Contact us to see if we currently provide services in your area.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {IN_HOME_SERVICE_AREAS.map((area, i) => (
              <motion.div
                key={area.borough}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-primary-50 rounded-2xl p-5 border border-primary-100"
              >
                <div className="flex items-center gap-2 mb-3">
                  <MapPin size={15} className="text-primary-600" />
                  <h3 className="font-bold text-primary-600">{area.borough}</h3>
                </div>
                <ul className="space-y-1">
                  {area.neighborhoods.map((n) => (
                    <li key={n} className="text-xs text-gray-600 flex items-center gap-1.5">
                      <div className="w-1 h-1 rounded-full bg-primary-300 flex-shrink-0" />
                      {n}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 md:px-8 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Common Questions</h2>
          </motion.div>
          <div className="space-y-3">
            {FAQS.map((faq) => (
              <FAQItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-600 text-white py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">We Come to You — Anywhere in NYC</h2>
          <p className="text-white/80 text-lg mb-8">
            Book your first in-home session today. No referral needed. Free consultation available.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <BookNowButton variant="white" size="lg" text="Schedule In-Home Visit" />
            <a
              href="tel:+13479970221"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/70 text-white hover:bg-white hover:text-primary-600 font-semibold px-8 py-4 rounded-lg transition-all"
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
