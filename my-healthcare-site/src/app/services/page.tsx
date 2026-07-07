'use client'

import { useState, useRef, useEffect } from 'react'
import type { ElementType } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Search, Activity, Hand, Zap, Dumbbell, ChevronDown } from 'lucide-react'
import BookNowButton from '@/components/BookNowButton'
import { SERVICES, type Category } from '@/data/services'

const CATEGORY_META: Record<Category, { icon: ElementType; color: string }> = {
  'Therapy Programs': { icon: Activity, color: 'text-primary-600 bg-primary-50' },
  'Manual Techniques': { icon: Hand, color: 'text-green-800 bg-green-50' },
  'Specialized Treatments': { icon: Zap, color: 'text-purple-600 bg-purple-50' },
  'Training & Assessment': { icon: Dumbbell, color: 'text-orange-800 bg-orange-50' },
}

const FILTER_OPTIONS: Array<{ value: 'all' | Category; label: string }> = [
  { value: 'all',                    label: 'All Services' },
  { value: 'Therapy Programs',       label: 'Therapy Programs' },
  { value: 'Manual Techniques',      label: 'Manual Techniques' },
  { value: 'Specialized Treatments', label: 'Specialized Treatments' },
  { value: 'Training & Assessment',  label: 'Training & Assessment' },
]

export default function ServicesPage() {
  const [activeFilter, setActiveFilter] = useState<'all' | Category>('all')
  const [query, setQuery] = useState('')
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const selectedLabel = FILTER_OPTIONS.find(o => o.value === activeFilter)?.label ?? 'All Services'

  // Close dropdown on outside click
  useEffect(() => {
    if (!dropdownOpen) return
    const handler = (e: MouseEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) setDropdownOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [dropdownOpen])

  // Close dropdown on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setDropdownOpen(false) }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [])

  const filtered = SERVICES.filter((s) => {
    const matchCat = activeFilter === 'all' || s.category === activeFilter
    const matchQuery =
      !query ||
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.shortDescription.toLowerCase().includes(query.toLowerCase())
    return matchCat && matchQuery
  })

  return (
    <div className="pt-16">
      {/* Hero */}
      <section
        className="relative text-white overflow-hidden flex items-center min-h-[400px] md:min-h-[460px] lg:min-h-[520px]"
      >
        <Image
          src="/images/Comprehensive Rehabilitation Services.png"
          alt="Comprehensive Rehabilitation Services - NYC Home Rehab Physical Therapy"
          fill
          className="object-cover"
          style={{ objectPosition: 'center 30%' }}
          priority
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(rgba(9,24,48,.58), rgba(9,24,48,.58))' }}
        />

        <div className="max-w-[900px] mx-auto relative z-10 text-center w-full px-4 py-8 md:py-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center gap-4"
          >
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 font-semibold text-accent-300"
              style={{ fontSize: '13px' }}
            >
              <span className="w-1.5 h-1.5 bg-accent-300 rounded-full" />
              OUR SERVICES
            </div>

            {/* Headline — clamp() handles all 9 breakpoints without media queries */}
            <h1
              style={{
                textShadow: '0 3px 12px rgba(0,0,0,.35)',
                lineHeight: 1.18,
                margin: 0,
              }}
            >
              <span
                className="block"
                style={{
                  color: '#FFFFFF',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  fontSize: 'clamp(32px, 4.5vw, 56px)',
                }}
              >
                COMPREHENSIVE
              </span>
              <span
                className="block"
                style={{
                  color: '#F4B321',
                  fontWeight: 900,
                  fontSize: 'clamp(38px, 5.5vw, 68px)',
                  marginTop: '4px',
                }}
              >
                Rehabilitation Services
              </span>
            </h1>

            {/* Subtitle */}
            <p
              className="text-center"
              style={{
                color: 'rgba(255,255,255,0.90)',
                maxWidth: '700px',
                fontSize: 'clamp(16px, 2vw, 22px)',
                lineHeight: 1.45,
              }}
            >
              21 specialized therapy services delivered by licensed physical therapists — directly
              to your home across Manhattan, Brooklyn, and Queens.
            </p>

            {/* CTA */}
            <BookNowButton variant="white" size="lg" text="Book a Free Consultation" />
          </motion.div>
        </div>
      </section>

      {/* Filter + Search */}
      <section
        className="sticky top-16 z-30"
        style={{
          background: 'rgba(241,245,249,0.97)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid #E7ECF3',
        }}
      >
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '14px 32px' }}>
          <div className="flex flex-col md:flex-row md:items-center gap-3">

            {/* Category dropdown */}
            <div ref={dropdownRef} style={{ position: 'relative', flexShrink: 0, width: '260px' }} className="w-full md:w-[260px]">
              {/* Trigger */}
              <button
                type="button"
                onClick={() => setDropdownOpen(v => !v)}
                aria-haspopup="listbox"
                aria-expanded={dropdownOpen}
                aria-label={`Filter by category: ${selectedLabel}`}
                className="focus-visible:ring-2 focus-visible:ring-yellow-400 focus-visible:ring-offset-2 focus-visible:outline-none"
                style={{
                  width: '100%',
                  height: '52px',
                  borderRadius: '14px',
                  background: '#FFFFFF',
                  border: dropdownOpen ? '1.5px solid #F4B321' : '1px solid #E5E7EB',
                  boxShadow: dropdownOpen
                    ? '0 0 0 3px rgba(244,179,33,0.13), 0 2px 12px rgba(23,59,109,0.08)'
                    : '0 2px 8px rgba(23,59,109,0.06)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingLeft: '16px',
                  paddingRight: '12px',
                  cursor: 'pointer',
                  transition: 'border-color 200ms, box-shadow 200ms',
                  outline: 'none',
                }}
              >
                <span style={{
                  fontSize: '15px',
                  fontWeight: 600,
                  color: activeFilter === 'all' ? '#64748B' : '#D4900A',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}>
                  {selectedLabel}
                </span>
                <ChevronDown
                  size={17}
                  aria-hidden
                  style={{
                    color: '#94A3B8',
                    flexShrink: 0,
                    marginLeft: '8px',
                    transition: 'transform 200ms',
                    transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  }}
                />
              </button>

              {/* Dropdown panel */}
              <AnimatePresence>
                {dropdownOpen && (
                  <motion.ul
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                    role="listbox"
                    aria-label="Service categories"
                    style={{
                      position: 'absolute',
                      top: 'calc(100% + 6px)',
                      left: 0,
                      width: '100%',
                      background: '#FFFFFF',
                      border: '1px solid #E5E7EB',
                      borderRadius: '14px',
                      boxShadow: '0 8px 32px rgba(23,59,109,0.13)',
                      zIndex: 50,
                      overflow: 'hidden',
                      padding: '6px',
                      listStyle: 'none',
                      margin: 0,
                    }}
                  >
                    {FILTER_OPTIONS.map((opt) => {
                      const isSelected = activeFilter === opt.value
                      return (
                        <li key={opt.value} role="option" aria-selected={isSelected}>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveFilter(opt.value)
                              setDropdownOpen(false)
                            }}
                            className="focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-yellow-400 focus-visible:outline-none"
                            style={{
                              width: '100%',
                              textAlign: 'left',
                              padding: '10px 14px',
                              borderRadius: '10px',
                              fontSize: '14.5px',
                              fontWeight: isSelected ? 600 : 400,
                              color: isSelected ? '#D4900A' : '#173B6C',
                              background: isSelected ? 'rgba(244,179,33,0.09)' : 'transparent',
                              border: 'none',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '10px',
                              transition: 'background 150ms',
                              outline: 'none',
                            }}
                            onMouseEnter={(e) => {
                              if (!isSelected) e.currentTarget.style.background = '#F1F5F9'
                            }}
                            onMouseLeave={(e) => {
                              if (!isSelected) e.currentTarget.style.background = 'transparent'
                            }}
                          >
                            <span
                              aria-hidden
                              style={{
                                width: '7px',
                                height: '7px',
                                borderRadius: '50%',
                                background: isSelected ? '#F4B321' : '#CBD5E1',
                                flexShrink: 0,
                                transition: 'background 150ms',
                              }}
                            />
                            {opt.label}
                          </button>
                        </li>
                      )
                    })}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            {/* Search bar */}
            <div className="relative w-full md:flex-1" style={{ maxWidth: '420px' }}>
              <Search
                size={16}
                aria-hidden
                className="absolute top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ left: '16px', color: '#94A3B8' }}
              />
              <input
                type="search"
                placeholder="Search therapy services..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full focus:outline-none"
                style={{
                  height: '52px',
                  borderRadius: '14px',
                  background: '#FFFFFF',
                  border: '1px solid #E5E7EB',
                  paddingLeft: '46px',
                  paddingRight: '16px',
                  fontSize: '15px',
                  color: '#1E293B',
                  boxShadow: '0 2px 8px rgba(23,59,109,0.06)',
                  transition: 'border-color 200ms, box-shadow 200ms',
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#F4B321'
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(244,179,33,0.13), 0 2px 12px rgba(23,59,109,0.08)'
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = '#E5E7EB'
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(23,59,109,0.06)'
                }}
              />
            </div>

          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-16 px-4 md:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <p className="text-lg">No services match your search.</p>
              <button
                onClick={() => { setQuery(''); setActiveFilter('all') }}
                className="mt-4 text-sm text-primary-600 hover:underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filtered.map((service, i) => {
                const { color } = CATEGORY_META[service.category]
                const textColor = color.split(' ')[0]
                return (
                  <motion.div
                    key={service.slug}
                    className="h-full"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
                  >
                    <Link
                      href={`/services/${service.slug}`}
                      className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer"
                    >
                      {/* Service image */}
                      <div className="relative bg-primary-50 overflow-hidden flex-shrink-0" style={{ height: '220px' }}>
                        <Image
                          src={service.image}
                          alt={service.name}
                          fill
                          className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
                          style={{ objectPosition: 'center 20%' }}
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                        {/* Top gradient for badge readability */}
                        <div
                          className="absolute inset-0 pointer-events-none"
                          style={{ background: 'linear-gradient(180deg, rgba(0,0,0,.28), transparent 45%)' }}
                        />
                        <div className="absolute top-4 left-4">
                          <span className={`text-xs uppercase font-semibold tracking-wide px-3.5 py-1.5 rounded-full backdrop-blur-sm bg-white/85 ${textColor}`}>
                            {service.category}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col flex-1 p-5">
                        <h2
                          className="font-bold text-primary-600 mb-2 group-hover:text-primary-500 transition-colors"
                          style={{ fontSize: '1.125rem', lineHeight: 1.2, fontWeight: 700 }}
                        >
                          {service.name}
                        </h2>
                        <p
                          className="text-gray-600 flex-1 line-clamp-3"
                          style={{ fontSize: '15px', lineHeight: '1.55' }}
                        >
                          {service.shortDescription}
                        </p>
                        <div className="flex items-center gap-1.5 text-primary-600 font-semibold text-sm group-hover:gap-3 transition-all mt-auto pt-4">
                          Learn More <ArrowRight size={14} />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-primary-600 text-white py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Not sure which service is right for you?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Book a free consultation and our therapists will evaluate your condition and recommend
            the most effective treatment plan for your specific needs.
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
