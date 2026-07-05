'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Heart, Star, Shield, Lightbulb, Users, MapPin } from 'lucide-react'
import BookNowButton from '@/components/BookNowButton'
import PageHero from '@/components/PageHero'

const VALUES = [
  {
    icon: Heart,
    title: 'Compassion',
    description:
      'We treat every patient with empathy, dignity, and respect — recognizing that healing is as much emotional as it is physical.',
  },
  {
    icon: Star,
    title: 'Excellence',
    description:
      'Our therapists pursue the highest standards of clinical care, continuously updating their skills through advanced training and education.',
  },
  {
    icon: Shield,
    title: 'Integrity',
    description:
      'We are honest, transparent, and ethical in all our interactions — with patients, families, and partners.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description:
      'We embrace evidence-based practices and emerging technologies to provide the most effective, up-to-date care available.',
  },
  {
    icon: Users,
    title: 'Patient-Centered Care',
    description:
      'Every treatment plan is built around your unique goals, preferences, lifestyle, and schedule — not a one-size-fits-all protocol.',
  },
  {
    icon: MapPin,
    title: 'Community',
    description:
      'We are rooted in NYC and committed to improving the health and wellbeing of the communities we serve across Manhattan, Brooklyn, and Queens.',
  },
]

export default function MissionVisionClient() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <PageHero
        badge="ABOUT US"
        heading="Our Mission & Vision"
        description="Driven by purpose. Guided by values. Committed to your recovery."
        image="/images/Our%20Mission%20%26%20Vision.png"
        imagePosition="60% 20%"
      />

      {/* Mission */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <div className="flex justify-center">
              <div
                className="relative w-full h-[240px] md:w-[280px] md:h-[280px] lg:w-[320px] lg:h-[320px] rounded-3xl overflow-hidden bg-white flex-shrink-0"
                style={{ boxShadow: '0 20px 50px rgba(15,23,42,.10)' }}
              >
                <Image
                  src="/images/Our%20Mission.png"
                  alt="Our Mission — expert in-home physical therapy across NYC"
                  fill
                  className="object-cover"
                  style={{ objectPosition: 'center top' }}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 280px, 320px"
                />
              </div>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary-600 mb-6">Our Mission</h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                To provide expert, compassionate, and highly personalized physical therapy services
                that empower New Yorkers to recover, move, and live their fullest lives — delivered
                where they need us most: at home.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We believe that access to world-class rehabilitation should not be limited by
                transportation barriers, clinic hours, or the intimidation of a clinical environment.
                By bringing care to our patients, we remove every obstacle between them and their
                best possible recovery.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-20 px-4 md:px-8 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-600 mb-6">Our Vision</h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                To become New York City's most trusted and accessible physical therapy practice —
                known for transforming lives through exceptional in-home care and a deeply
                patient-centered approach.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We envision a future where every New Yorker, regardless of age, mobility level, or
                circumstance, has access to the expert rehabilitation they need. We are building
                that future one patient, one home visit, one recovery at a time.
              </p>
            </div>
            <div className="flex justify-center order-1 lg:order-2">
              <div
                className="relative w-full h-[240px] md:w-[280px] md:h-[280px] lg:w-[320px] lg:h-[320px] rounded-3xl overflow-hidden bg-white flex-shrink-0"
                style={{ boxShadow: '0 20px 50px rgba(15,23,42,.10)' }}
              >
                <Image
                  src="/images/Our%20Vision.png"
                  alt="Our Vision — accessible physical therapy for every New Yorker"
                  fill
                  className="object-cover"
                  style={{ objectPosition: 'center top' }}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 280px, 320px"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-600 rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
              <span className="w-2 h-2 bg-primary-600 rounded-full" />
              What Guides Us
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Our Core <span className="text-gradient">Values</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These six values shape every decision we make, every treatment we deliver, and every
              relationship we build.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VALUES.map((value, i) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="bg-white border border-gray-100 rounded-2xl p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center mb-4">
                    <Icon size={22} className="text-primary-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-600 text-white py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience care driven by purpose</h2>
          <p className="text-white/80 text-lg mb-8">
            Book a free consultation and see our mission in action.
          </p>
          <BookNowButton variant="white" size="lg" text="Book Free Consultation" />
        </div>
      </section>
    </div>
  )
}
