'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, ChevronDown } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import BookNowButton from './BookNowButton'
import MegaMenuComponent from './MegaMenu'
import {
  homeMegaMenu,
  aboutMegaMenu,
  servicesMegaMenu,
  insuranceMegaMenu,
  locationsMegaMenu,
  contactMegaMenu,
  type MegaMenuConfig,
} from '@/data/megaMenus'

// ─── Mobile item lists ────────────────────────────────────────────────────────

interface MobileItem {
  label: string
  href: string
}

const ABOUT_ITEMS: MobileItem[] = [
  { label: 'About Us',             href: '/about' },
  { label: 'Our Mission & Vision', href: '/about/mission-vision' },
  { label: 'Meet Our Therapists',  href: '/about/therapists' },
]

const SERVICE_ITEMS: MobileItem[] = [
  { label: 'All Services',              href: '/services' },
  { label: 'Home Physical Therapy',     href: '/services/home-based-physical-therapy' },
  { label: 'Neurological Rehab',        href: '/services/neurological-rehabilitation' },
  { label: 'Post-Surgical Rehab',       href: '/services/post-surgical-rehabilitation' },
  { label: 'Pelvic Floor Therapy',      href: '/services/pelvic-floor-therapy' },
  { label: 'Balance & Fall Prevention', href: '/services/balance-fall-prevention-training' },
  { label: 'Massage Therapy',           href: '/services/massage-therapy' },
]

const INSURANCE_ITEMS: MobileItem[] = [
  { label: 'Accepted Insurance', href: '/#insurance' },
  { label: 'Verify Insurance',   href: 'tel:+13479970221' },
]


const CONTACT_ITEMS: MobileItem[] = [
  { label: 'Contact Us',       href: '/#contact' },
  { label: 'Book Appointment', href: '/#book' },
]

// ─── Desktop nav items ────────────────────────────────────────────────────────

interface NavItem {
  label: string
  href: string
  megaMenu: MegaMenuConfig
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home',      href: '/',           megaMenu: homeMegaMenu },
  { label: 'About',     href: '/about',      megaMenu: aboutMegaMenu },
  { label: 'Services',  href: '/services',   megaMenu: servicesMegaMenu },
  { label: 'Insurance', href: '/#insurance', megaMenu: insuranceMegaMenu },
  { label: 'Locations', href: '/locations',  megaMenu: locationsMegaMenu },
  { label: 'Contact',   href: '/contact',    megaMenu: contactMegaMenu },
]

// ─── Shared mobile accordion item renderer ────────────────────────────────────

const itemCls =
  'block pl-8 pr-5 py-3 text-sm text-gray-600 hover:text-accent-600 hover:bg-accent-50 transition-colors'

function MobileItems({
  items,
  onClose,
}: {
  items: MobileItem[]
  onClose: () => void
}) {
  return (
    <>
      {items.map((item) => {
        const ext =
          item.href.startsWith('tel:') ||
          item.href.startsWith('mailto:') ||
          item.href.startsWith('http')
        return ext ? (
          <a key={item.label} href={item.href} onClick={onClose} className={itemCls}>
            {item.label}
          </a>
        ) : (
          <Link key={item.label} href={item.href} onClick={onClose} className={itemCls}>
            {item.label}
          </Link>
        )
      })}
    </>
  )
}

// ─── Main Navbar ──────────────────────────────────────────────────────────────

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout>>()
  const scrollTimer = useRef<ReturnType<typeof setTimeout>>()
  const isScrolling = useRef(false)
  const headerRef = useRef<HTMLElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    setOpenDropdown(null)
    setIsMobileOpen(false)
    setExpandedMobile(null)
  }, [pathname])

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setOpenDropdown(null)
      isScrolling.current = true
      clearTimeout(scrollTimer.current)
      scrollTimer.current = setTimeout(() => {
        isScrolling.current = false
      }, 300)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      clearTimeout(scrollTimer.current)
    }
  }, [])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenDropdown(null)
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [])

  useEffect(() => () => clearTimeout(closeTimer.current), [])

  const openMenu = useCallback((name: string) => {
    if (isScrolling.current) return
    clearTimeout(closeTimer.current)
    setOpenDropdown(name)
  }, [])

  const scheduleClose = useCallback(() => {
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 160)
  }, [])

  const closeMenu = useCallback(() => {
    clearTimeout(closeTimer.current)
    setOpenDropdown(null)
  }, [])

  const activeConfig = openDropdown
    ? (NAV_ITEMS.find((i) => i.label.toLowerCase() === openDropdown)?.megaMenu ?? null)
    : null

  const toggleMobile = (key: string) =>
    setExpandedMobile(expandedMobile === key ? null : key)

  const closeMobile = () => setIsMobileOpen(false)

  return (
    <>
      <motion.header
        ref={headerRef}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md border-b border-gray-100"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16 gap-2">

            {/* Logo — flex-shrink-0 prevents it from compressing */}
            <Link
              href="/"
              className="flex items-center gap-2 flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 rounded-lg"
            >
              <div className="relative h-10 w-10">
                <Image
                  src="/images/logo.png"
                  alt="NYC Home Rehab Physical Therapy Logo"
                  fill
                  className="object-contain"
                  priority
                  sizes="40px"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-base leading-tight text-primary-600 whitespace-nowrap">
                  NYC Home Rehab
                </span>
                <span className="text-xs font-medium tracking-wider leading-tight text-accent-700 whitespace-nowrap">
                  PHYSICAL THERAPY
                </span>
              </div>
            </Link>

            {/* Desktop Nav — flex-1 lets it fill remaining space; justify-center keeps links centered */}
            <nav className="hidden lg:flex flex-1 items-center justify-center gap-0" aria-label="Main navigation">
              {NAV_ITEMS.map((item) => {
                const key = item.label.toLowerCase()
                const isActive = openDropdown === key
                return (
                  <div
                    key={item.label}
                    onMouseEnter={() => openMenu(key)}
                    onMouseLeave={scheduleClose}
                  >
                    <button
                      onClick={() => setOpenDropdown(isActive ? null : key)}
                      className={`flex items-center gap-0.5 px-2.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 text-primary-600 hover:text-accent-600 hover:bg-accent-50 ${
                        isActive ? 'bg-accent-50 text-accent-600' : ''
                      }`}
                      aria-expanded={isActive}
                      aria-haspopup="true"
                    >
                      {item.label}
                      <ChevronDown
                        size={13}
                        className={`transition-transform duration-200 ${
                          isActive ? 'rotate-180 text-accent-500' : 'text-primary-600/60'
                        }`}
                      />
                    </button>
                  </div>
                )
              })}
            </nav>

            {/* Right side — flex-shrink-0 keeps it from collapsing */}
            <div className="hidden lg:flex items-center gap-6 flex-shrink-0">
              <a
                href="tel:+13479970221"
                className="flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-accent-500 transition-colors duration-300 whitespace-nowrap"
                aria-label="Call us at 347-997-0221"
              >
                <Phone size={14} className="text-accent-500" aria-hidden />
                347-997-0221
              </a>
              <BookNowButton size="sm" variant="primary" />
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden p-2 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 transition-colors text-primary-600 hover:bg-accent-50"
              aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileOpen}
            >
              {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Desktop mega menu */}
        <AnimatePresence>
          {activeConfig && (
            <div
              key={openDropdown}
              onMouseEnter={() => clearTimeout(closeTimer.current)}
              onMouseLeave={scheduleClose}
            >
              <MegaMenuComponent config={activeConfig} onClose={closeMenu} />
            </div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMobile}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
            />

            {/* Drawer panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-80 bg-white shadow-2xl lg:hidden flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="relative h-9 w-9">
                    <Image
                      src="/images/logo.png"
                      alt="NYC Home Rehab"
                      fill
                      className="object-contain"
                      sizes="36px"
                    />
                  </div>
                  <span className="font-bold text-primary-600 text-base">NYC Home Rehab</span>
                </div>
                <button
                  onClick={closeMobile}
                  className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 focus:outline-none"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Scrollable nav items */}
              <nav className="flex-1 overflow-y-auto" aria-label="Mobile navigation">

                {/* Home — direct link */}
                <Link
                  href="/"
                  onClick={closeMobile}
                  className="flex items-center justify-between px-5 py-4 border-b border-gray-50 text-gray-800 font-semibold hover:bg-accent-50 hover:text-accent-700 transition-colors"
                >
                  Home
                </Link>

                {/* About */}
                <MobileAccordion
                  id="about"
                  label="About"
                  expanded={expandedMobile}
                  onToggle={toggleMobile}
                >
                  <MobileItems items={ABOUT_ITEMS} onClose={closeMobile} />
                </MobileAccordion>

                {/* Services */}
                <MobileAccordion
                  id="services"
                  label="Services"
                  expanded={expandedMobile}
                  onToggle={toggleMobile}
                >
                  <MobileItems items={SERVICE_ITEMS} onClose={closeMobile} />
                </MobileAccordion>

                {/* Insurance */}
                <MobileAccordion
                  id="insurance"
                  label="Insurance"
                  expanded={expandedMobile}
                  onToggle={toggleMobile}
                >
                  <MobileItems items={INSURANCE_ITEMS} onClose={closeMobile} />
                </MobileAccordion>

                {/* Locations */}
                <MobileAccordion
                  id="locations"
                  label="Locations"
                  expanded={expandedMobile}
                  onToggle={toggleMobile}
                >
                  <MobileLocationsItems onClose={closeMobile} />
                </MobileAccordion>

                {/* Contact */}
                <MobileAccordion
                  id="contact"
                  label="Contact"
                  expanded={expandedMobile}
                  onToggle={toggleMobile}
                >
                  <MobileItems items={CONTACT_ITEMS} onClose={closeMobile} />
                </MobileAccordion>

              </nav>

              {/* Footer */}
              <div className="p-5 border-t border-gray-100 space-y-3">
                <a
                  href="tel:+13479970221"
                  className="flex items-center gap-2 text-gray-600 hover:text-primary-600 text-sm font-medium transition-colors"
                >
                  <Phone size={16} />
                  347-997-0221
                </a>
                <BookNowButton size="md" variant="primary" className="w-full justify-center" />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

// ─── Mobile locations: nested borough sub-accordions ─────────────────────────

function MobileLocationsItems({ onClose }: { onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null)
  const toggle = (id: string) => setExpanded(prev => (prev === id ? null : id))

  const boroughBtnCls =
    'flex items-center justify-between w-full pl-8 pr-5 py-3 text-sm font-semibold text-gray-700 hover:bg-accent-50 hover:text-accent-700 transition-colors'
  const subLinkCls =
    'block pl-12 pr-5 py-2.5 text-sm text-gray-600 hover:text-accent-600 hover:bg-accent-50 transition-colors'

  return (
    <>
      {/* Manhattan */}
      <div>
        <button
          type="button"
          onClick={() => toggle('manhattan')}
          className={boroughBtnCls}
          aria-expanded={expanded === 'manhattan'}
        >
          Manhattan
          <ChevronDown
            size={14}
            className={`transition-transform duration-200 ${expanded === 'manhattan' ? 'rotate-180' : ''}`}
          />
        </button>
        <AnimatePresence>
          {expanded === 'manhattan' && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <Link href="/locations/clinics" onClick={onClose} className={subLinkCls}>
                Midtown Manhattan
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Queens */}
      <div>
        <button
          type="button"
          onClick={() => toggle('queens')}
          className={boroughBtnCls}
          aria-expanded={expanded === 'queens'}
        >
          Queens
          <ChevronDown
            size={14}
            className={`transition-transform duration-200 ${expanded === 'queens' ? 'rotate-180' : ''}`}
          />
        </button>
        <AnimatePresence>
          {expanded === 'queens' && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <Link href="/locations/clinics" onClick={onClose} className={subLinkCls}>
                Woodside
              </Link>
              <Link href="/locations/clinics" onClick={onClose} className={subLinkCls}>
                Astoria / Long Island City
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Brooklyn */}
      <div>
        <button
          type="button"
          onClick={() => toggle('brooklyn')}
          className={boroughBtnCls}
          aria-expanded={expanded === 'brooklyn'}
        >
          Brooklyn
          <ChevronDown
            size={14}
            className={`transition-transform duration-200 ${expanded === 'brooklyn' ? 'rotate-180' : ''}`}
          />
        </button>
        <AnimatePresence>
          {expanded === 'brooklyn' && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <Link href="/locations/brooklyn" onClick={onClose} className={subLinkCls}>
                In-Home Physical Therapy
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}

// ─── Mobile accordion shell ───────────────────────────────────────────────────

function MobileAccordion({
  id,
  label,
  expanded,
  onToggle,
  children,
}: {
  id: string
  label: string
  expanded: string | null
  onToggle: (id: string) => void
  children: React.ReactNode
}) {
  const isOpen = expanded === id
  return (
    <div className="border-b border-gray-50">
      <button
        onClick={() => onToggle(id)}
        className="flex items-center justify-between w-full px-5 py-4 text-gray-800 font-semibold hover:bg-accent-50 hover:text-accent-700 transition-colors"
        aria-expanded={isOpen}
      >
        {label}
        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden bg-gray-50"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
