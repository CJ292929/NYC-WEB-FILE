'use client'

import { useEffect, useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { supabase } from '@/lib/supabase'
import { Service } from '@/types'
import { ArrowRight } from 'lucide-react'
import BookNowButton from './BookNowButton'

// Fallback map for Supabase records that lack image_url
const SERVICE_IMAGES: Record<string, string> = {
  'Home-Based Physical Therapy':        '/images/services/home-based-physical-therapy.jpeg',
  'Post-Surgical Rehabilitation':        '/images/services/post-surgical-rehabilitation.jpeg',
  'Neurological Rehabilitation':         '/images/services/neurological-rehabilitation.jpeg',
  'Balance & Fall Prevention':           '/images/services/balance-fall-prevention.jpeg',
  'Comprehensive PT Evaluation':         '/images/services/comprehensive-pt-evaluation.jpeg',
  'Manual Therapy':                      '/images/services/manual-therapy.jpeg',
  'Therapeutic Exercise Programs':       '/images/services/therapeutic-exercise.jpeg',
  'Gait & Mobility Training':            '/images/services/gait-mobility-training.jpeg',
  'Functional Mobility Training':        '/images/services/functional-mobility-training.jpeg',
  'Active Release Technique (ART)':      '/images/services/active-release-technique.jpeg',
  'Myofascial Release':                  '/images/services/myofascial-release.jpeg',
  'Graston Technique / IASTM':           '/images/services/graston-iastm.jpeg',
  'Ultrasound Therapy':                  '/images/services/ultrasound-therapy.jpeg',
  'Pain Management Therapy':             '/images/services/pain-management-therapy.jpeg',
  'Spinal Decompression / Traction':     '/images/services/spinal-decompression.jpeg',
  'Spinal Manipulation & Mobilization':  '/images/services/spinal-manipulation.jpeg',
  'Medical Massage':                     '/images/services/medical-massage.jpeg',
  'Massage Therapy':                     '/images/services/medical-massage.jpeg',
  'Acupuncture':                         '/images/services/acupuncture.jpeg',
  'Pelvic Floor Vitality Program':       '/images/services/pelvic-floor-vitality.jpeg',
  'Adjustments':                         '/images/services/adjustments.jpeg',
  'Home Exercise Program (HEP)':         '/images/services/home-exercise-program.jpeg',
}

type ServiceData = Omit<Service, 'id' | 'created_at'>

const PLACEHOLDER_SERVICES: ServiceData[] = [
  {
    title: 'Home-Based Physical Therapy',
    description:
      'High-quality rehabilitation delivered directly to your home. Our licensed PTs bring everything needed for a full clinical session — right to your door.',
    icon: 'Home',
    image_url: '/images/services/home-based-physical-therapy.jpeg',
    is_active: true,
    display_order: 1,
  },
  {
    title: 'Post-Surgical Rehabilitation',
    description:
      "Restoring strength, mobility, and function after joint replacement, spinal surgery, or any surgical procedure. Structured protocols tailored to your surgeon's guidelines.",
    icon: 'Stethoscope',
    image_url: '/images/services/post-surgical-rehabilitation.jpeg',
    is_active: true,
    display_order: 2,
  },
  {
    title: 'Neurological Rehabilitation',
    description:
      "Specialized therapy for patients with stroke, Parkinson's disease, MS, TBI, and other neurological conditions to maximize functional recovery and independence.",
    icon: 'Brain',
    image_url: '/images/services/neurological-rehabilitation.jpeg',
    is_active: true,
    display_order: 3,
  },
  {
    title: 'Balance & Fall Prevention',
    description:
      'Essential training for older adults and those at risk of falling. Home safety assessments, strength training, and balance exercises to reduce fall risk.',
    icon: 'Shield',
    image_url: '/images/services/balance-fall-prevention.jpeg',
    is_active: true,
    display_order: 4,
  },
  {
    title: 'Comprehensive PT Evaluation',
    description:
      'The foundation of effective treatment. A thorough assessment of posture, strength, mobility, and function to create your personalized care plan.',
    icon: 'ClipboardList',
    image_url: '/images/services/comprehensive-pt-evaluation.jpeg',
    is_active: true,
    display_order: 5,
  },
  {
    title: 'Manual Therapy',
    description:
      'Hands-on techniques including joint mobilization, soft tissue work, and manipulation to reduce pain, improve mobility, and restore normal movement patterns.',
    icon: 'Hand',
    image_url: '/images/services/manual-therapy.jpeg',
    is_active: true,
    display_order: 6,
  },
  {
    title: 'Therapeutic Exercise Programs',
    description:
      'Evidence-based exercise programs designed to improve strength, flexibility, endurance, and coordination — customized to your diagnosis and goals.',
    icon: 'Dumbbell',
    image_url: '/images/services/therapeutic-exercise.jpeg',
    is_active: true,
    display_order: 7,
  },
  {
    title: 'Gait & Mobility Training',
    description:
      'Improving walking patterns, coordination, and endurance for patients recovering from injury, surgery, or neurological events.',
    icon: 'PersonStanding',
    image_url: '/images/services/gait-mobility-training.jpeg',
    is_active: true,
    display_order: 8,
  },
  {
    title: 'Functional Mobility Training',
    description:
      'Improving your ability to perform everyday tasks — getting up from a chair, climbing stairs, reaching overhead — with safety and confidence.',
    icon: 'Activity',
    image_url: '/images/services/functional-mobility-training.jpeg',
    is_active: true,
    display_order: 9,
  },
  {
    title: 'Active Release Technique (ART)',
    description:
      'Specialized soft tissue therapy for treating muscle tightness, nerve compression, and repetitive strain injuries using targeted movement and pressure.',
    icon: 'Zap',
    image_url: '/images/services/active-release-technique.jpeg',
    is_active: true,
    display_order: 10,
  },
  {
    title: 'Myofascial Release',
    description:
      'Specialized technique targeting fascial restrictions throughout the body to relieve chronic pain, improve range of motion, and restore normal tissue mobility.',
    icon: 'RotateCcw',
    image_url: '/images/services/myofascial-release.jpeg',
    is_active: true,
    display_order: 11,
  },
  {
    title: 'Graston Technique / IASTM',
    description:
      'Advanced instrument-assisted soft tissue mobilization to break down scar tissue and fascial restrictions, accelerating recovery from tendonitis and chronic injuries.',
    icon: 'Zap',
    image_url: '/images/services/graston-iastm.jpeg',
    is_active: true,
    display_order: 12,
  },
  {
    title: 'Ultrasound Therapy',
    description:
      'Uses therapeutic sound waves to promote tissue healing, reduce inflammation, and accelerate recovery from soft tissue injuries and chronic conditions.',
    icon: 'Waves',
    image_url: '/images/services/ultrasound-therapy.jpeg',
    is_active: true,
    display_order: 13,
  },
  {
    title: 'Pain Management Therapy',
    description:
      'Reducing acute and chronic pain through targeted manual therapy, modalities, and therapeutic exercise — decreasing reliance on medications.',
    icon: 'HeartPulse',
    image_url: '/images/services/pain-management-therapy.jpeg',
    is_active: true,
    display_order: 14,
  },
  {
    title: 'Spinal Decompression / Traction',
    description:
      'Relieving pressure on spinal discs and nerve roots to treat herniated discs, sciatica, spinal stenosis, and degenerative disc disease.',
    icon: 'ArrowUpDown',
    image_url: '/images/services/spinal-decompression.jpeg',
    is_active: true,
    display_order: 15,
  },
  {
    title: 'Spinal Manipulation & Mobilization',
    description:
      'Restoring joint function, reducing pain, and improving mobility through controlled spinal techniques performed by our licensed physical therapists.',
    icon: 'ArrowUpDown',
    image_url: '/images/services/spinal-manipulation.jpeg',
    is_active: true,
    display_order: 16,
  },
  {
    title: 'Medical Massage',
    description:
      'Targeted therapeutic massage to relieve muscle tension, reduce pain, and improve circulation — integrated into your physical therapy treatment plan.',
    icon: 'Heart',
    image_url: '/images/services/medical-massage.jpeg',
    is_active: true,
    display_order: 17,
  },
  {
    title: 'Acupuncture',
    description:
      'Holistic treatment promoting natural healing, reducing pain, and restoring balance. Performed by licensed practitioners as a complement to your PT program.',
    icon: 'Leaf',
    image_url: '/images/services/acupuncture.jpeg',
    is_active: true,
    display_order: 18,
  },
  {
    title: 'Pelvic Floor Vitality Program',
    description:
      'Strength, stability, and confidence for everyday life. Specialized pelvic floor therapy for incontinence, pelvic pain, prenatal, and postpartum care.',
    icon: 'Baby',
    image_url: '/images/services/pelvic-floor-vitality.jpeg',
    is_active: true,
    display_order: 19,
  },
  {
    title: 'Massage Therapy',
    description:
      'Clinical and therapeutic massage with Jonathan Choi, LMT, designed to support recovery, reduce muscle tension, and improve mobility. Available at our Midtown Manhattan location.',
    icon: 'Heart',
    image_url: '/images/services/medical-massage.jpeg',
    is_active: true,
    display_order: 20,
  },
  {
    title: 'Adjustments',
    description:
      'Restoring proper joint alignment and improving mobility through precise chiropractic-style adjustments performed by our licensed physical therapists.',
    icon: 'RotateCcw',
    image_url: '/images/services/adjustments.jpeg',
    is_active: true,
    display_order: 21,
  },
  {
    title: 'Home Exercise Program (HEP)',
    description:
      'Customized exercise programs designed for long-term recovery and injury prevention. Our therapists train you and follow up on your progress between sessions.',
    icon: 'Dumbbell',
    image_url: '/images/services/home-exercise-program.jpeg',
    is_active: true,
    display_order: 22,
  },
]

function ServiceCard({
  service,
  index,
}: {
  service: ServiceData & { id?: string }
  index: number
}) {
  const imageUrl = service.image_url || SERVICE_IMAGES[service.title] || null

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="group relative flex flex-col rounded-[20px] border border-gray-100 bg-white shadow-[0_1px_12px_rgba(27,58,95,0.06)] hover:shadow-[0_8px_32px_rgba(27,58,95,0.14)] hover:-translate-y-1.5 hover:border-accent-200/70 transition-all duration-300 overflow-hidden h-full"
      aria-label={`Service: ${service.title}`}
    >
      {/* Gold hairline at very top — appears on hover */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent-400/0 group-hover:via-accent-400 to-transparent transition-all duration-300 z-20"
        aria-hidden
      />

      {/* Service image */}
      <div className="relative w-full flex-shrink-0 overflow-hidden" style={{ height: '200px' }}>
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={service.title}
            fill
            className="object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full bg-primary-900" />
        )}
        {/* Soft shadow at image bottom for contrast with content */}
        <div
          className="absolute bottom-0 left-0 right-0 h-10 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.08))' }}
          aria-hidden
        />
      </div>

      {/* Card content */}
      <div className="flex flex-col flex-1 p-6">
        <h3 className="text-[15px] font-bold text-primary-800 mb-3 leading-snug group-hover:text-accent-600 transition-colors duration-200">
          {service.title}
        </h3>
        <p className="text-gray-500 leading-relaxed text-sm flex-1">
          {service.description}
        </p>
        <div className="pt-4 border-t border-gray-100 mt-5">
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 text-primary-600 font-semibold text-sm hover:text-accent-500 transition-colors duration-200 group/btn"
            aria-label={`Learn more about ${service.title}`}
          >
            Learn More
            <ArrowRight
              size={14}
              className="group-hover/btn:translate-x-1 transition-transform duration-200"
              aria-hidden
            />
          </button>
        </div>
      </div>

      {/* Gold accent line at very bottom — expands on hover */}
      <div
        className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-accent-400 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"
        aria-hidden
      />
    </motion.article>
  )
}

export default function Services() {
  const [services, setServices] = useState<ServiceData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showAll, setShowAll] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  useEffect(() => {
    async function fetchServices() {
      try {
        const { data, error } = await supabase
          .from('services')
          .select('*')
          .eq('is_active', true)
          .order('display_order', { ascending: true })

        if (error || !data || data.length === 0) {
          setServices(PLACEHOLDER_SERVICES)
        } else {
          setServices(data)
        }
      } catch {
        setServices(PLACEHOLDER_SERVICES)
      } finally {
        setIsLoading(false)
      }
    }
    fetchServices()
  }, [])

  const visibleServices = showAll ? services : services.slice(0, 12)

  return (
    <section
      id="services"
      className="py-14 md:py-16 lg:py-20 bg-gradient-to-b from-cream-light to-white relative"
      ref={ref}
      aria-label="Our services"
    >
      {/* Background radial glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[700px] bg-accent-400/[0.03] rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-700 mb-4 tracking-tight">
            <span className="text-accent-700">22+</span> Specialized Physical
            <br />
            <span className="italic">Therapy Services</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-400 to-accent-500 mx-auto rounded-full mb-6" />
          <p className="text-gray-600 text-lg leading-relaxed">
            From post-surgical recovery to pelvic floor therapy, neurological rehab to pain
            management — our licensed therapists deliver expert, evidence-based care for every
            condition and every stage of recovery.
          </p>
        </motion.div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="bg-white rounded-[20px] animate-pulse shadow-lg overflow-hidden">
                <div className="w-full bg-gray-200" style={{ height: '200px' }} />
                <div className="p-6">
                  <div className="h-4 bg-gray-200 rounded mb-3 w-3/4" />
                  <div className="space-y-2">
                    <div className="h-3 bg-gray-100 rounded" />
                    <div className="h-3 bg-gray-100 rounded w-5/6" />
                    <div className="h-3 bg-gray-100 rounded w-4/6" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {visibleServices.map((service, index) => (
                <ServiceCard key={service.title} service={service} index={index} />
              ))}
            </div>

            {services.length > 12 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.4 }}
                className="text-center mt-10"
              >
                <button
                  onClick={() => setShowAll(!showAll)}
                  className="px-8 py-4 bg-primary-700 hover:bg-accent-500 text-white hover:text-primary-900 font-bold rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
                >
                  {showAll ? 'Show Fewer Services' : `View All ${services.length} Services →`}
                </button>
              </motion.div>
            )}
          </>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10"
        >
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-cream-light to-white p-10 rounded-3xl border-2 border-dashed border-accent-300 text-center shadow-inner">
            <p className="text-primary-700 text-xl font-bold mb-2">
              Not sure which service is right for you?
            </p>
            <p className="text-gray-500 mb-5">
              Call us or book a free consultation and we&apos;ll guide you to the best treatment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <BookNowButton size="lg" variant="primary" text="Book Free Assessment" />
              <a
                href="tel:+13479970221"
                className="border-2 border-primary-500 text-primary-600 hover:bg-primary-600 hover:text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-300 text-center inline-flex items-center justify-center"
              >
                Call 347-997-0221
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
