'use client'

import { useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Plus, Minus, Phone } from 'lucide-react'

const FAQS = [
  {
    question: "Do I need a doctor's referral to start physical therapy?",
    answer:
      "No! In New York State, you have Direct Access to physical therapy. You can start treatment with us immediately without a doctor's referral for the first 30 days or 10 visits.",
  },
  {
    question: 'What areas of NYC do you serve?',
    answer:
      'We serve Manhattan, Brooklyn, and Queens. Our licensed therapists travel directly to your home, and we also have clinic locations in Midtown Manhattan (W 45th St), Woodside (67th St), and Astoria (30th Ave).',
  },
  {
    question: 'How does home physical therapy work?',
    answer:
      'After booking a free 15-minute consultation, we match you with a licensed therapist who specializes in your condition. They visit you at your preferred location with all necessary equipment for personalized, one-on-one sessions.',
  },
  {
    question: 'What insurance plans do you accept?',
    answer:
      'We accept most major insurance providers including Medicare Part B, Aetna, Cigna, United Healthcare, and more. We also handle all billing paperwork so you can focus on recovery. Contact us to verify your specific plan.',
  },
  {
    question: 'How long is each therapy session?',
    answer:
      'Standard sessions are 45–60 minutes of one-on-one dedicated time with your therapist. This includes assessment, treatment, and personalized exercises tailored to your recovery goals.',
  },
  {
    question: 'How quickly can I get an appointment?',
    answer:
      'Appointments are often available within 24 hours. We offer early morning and evening slots to fit your schedule, 7 days a week.',
  },
  {
    question: 'What conditions do you treat?',
    answer:
      'We treat 21+ conditions including post-surgical rehabilitation, neurological disorders (Parkinson\'s, MS, stroke), balance and fall prevention, sports injuries, chronic pain, pelvic floor issues, and mobility challenges.',
  },
  {
    question: 'Is home physical therapy as effective as clinic-based?',
    answer:
      'Yes — often more effective! Home PT allows us to assess and address real-world challenges in your actual environment, leading to better outcomes and faster recovery.',
  },
  {
    question: 'What should I prepare before my first session?',
    answer:
      'Just have a clear space (about 6×6 feet), comfortable clothing, water, and any relevant medical records or imaging. Your therapist brings all necessary equipment.',
  },
  {
    question: 'Can I book sessions for a family member or loved one?',
    answer:
      'Absolutely. Many of our clients book for elderly parents, post-surgery family members, or loved ones with mobility limitations. Just provide their information during booking.',
  },
]

export function FAQItem({ question, answer, index, isOpen, onToggle }: {
  question: string
  answer: ReactNode
  index: number
  isOpen: boolean
  onToggle: (index: number) => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={`group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border overflow-hidden ${
        isOpen ? 'border-accent-300' : 'border-transparent hover:border-accent-200'
      }`}
    >
      <button
        onClick={() => onToggle(index)}
        className="w-full flex items-center justify-between gap-4 p-6 text-left cursor-pointer"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-4">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-black flex-shrink-0 transition-all duration-300 ${
              isOpen
                ? 'bg-gradient-to-br from-accent-400 to-accent-500 text-white'
                : 'bg-gradient-to-br from-primary-700 to-primary-900 text-accent-400'
            }`}
          >
            {String(index + 1).padStart(2, '0')}
          </div>
          <h3
            className={`font-bold text-base md:text-lg transition-colors duration-200 ${
              isOpen ? 'text-accent-600' : 'text-primary-700 group-hover:text-accent-600'
            }`}
          >
            {question}
          </h3>
        </div>
        <div
          className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
            isOpen ? 'bg-accent-500 text-white' : 'bg-cream-light text-primary-600'
          }`}
        >
          {isOpen ? <Minus size={16} aria-hidden /> : <Plus size={16} aria-hidden />}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className={`px-6 pb-6 ${typeof answer === 'string' ? 'pl-20' : 'md:pl-20'}`}>
              <div className="pt-2 border-t border-gray-100">
                {typeof answer === 'string' ? (
                  <p className="text-gray-600 leading-relaxed pt-4 text-sm md:text-base">{answer}</p>
                ) : (
                  <div className="text-gray-600 leading-relaxed pt-4 text-sm md:text-base min-w-0">{answer}</div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const handleToggle = (index: number) => {
    setActiveIndex((prev) => (prev === index ? null : index))
  }

  return (
    <section
      id="faq"
      className="w-full pt-14 pb-20 bg-[#FDFBF7] relative"
      ref={ref}
      aria-label="Frequently asked questions"
    >
      {/* Background blobs */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-accent-400/5 rounded-full blur-3xl pointer-events-none" aria-hidden />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-primary-600/5 rounded-full blur-3xl pointer-events-none" aria-hidden />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* LEFT: Header — sticky */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="lg:sticky lg:top-24">
              <h2 className="text-4xl md:text-5xl font-bold text-primary-700 tracking-tight mb-4">
                Frequently
                <span
                  className="block bg-gradient-to-r from-accent-500 to-accent-400 bg-clip-text text-transparent italic"
                  style={{ paddingTop: '0.05em', paddingBottom: '0.15em' }}
                >
                  Asked Questions
                </span>
              </h2>

              <div className="w-20 h-1 bg-gradient-to-r from-accent-400 to-accent-500 rounded-full mb-6" />

              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Got questions about home physical therapy? We&apos;ve got answers. If you don&apos;t
                find what you&apos;re looking for, reach out to us directly.
              </p>

              <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-accent-400">
                <p className="text-primary-700 font-bold mb-1">Still have questions?</p>
                <p className="text-gray-500 text-sm mb-4">Our team is here to help 7 days a week.</p>
                <a
                  href="tel:+13479970221"
                  className="inline-flex items-center gap-2 text-accent-600 font-bold hover:text-primary-700 transition-colors"
                >
                  <Phone size={14} aria-hidden />
                  347-997-0221
                </a>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Accordion */}
          <div className="lg:col-span-2 space-y-4">
            {FAQS.map((faq, i) => (
              <FAQItem
                key={i}
                question={faq.question}
                answer={faq.answer}
                index={i}
                isOpen={activeIndex === i}
                onToggle={handleToggle}
              />
            ))}
            <Link
              href="/insurance-payments-faq"
              className="block bg-white p-6 rounded-2xl shadow-md hover:shadow-xl border-l-4 border-accent-400 transition-all duration-300 text-primary-700 hover:text-accent-600"
            >
              <span className="font-bold">Got an insurance check or EOB?</span>{' '}
              <span className="text-gray-600">Read:</span>{' '}
              <span className="font-bold underline underline-offset-2">
                Understanding Your Out-of-Network Insurance Payments &rarr;
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
