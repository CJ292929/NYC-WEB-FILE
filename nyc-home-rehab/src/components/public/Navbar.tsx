'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronDown, Menu, X, Phone } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import BookNowButton from '@/components/shared/BookNowButton'
import NavDropdown from './NavDropdown'
import { navItems } from '@/data/navigation'
import { cn } from '@/lib/utils'

export default function Navbar() {
  const [isScrolled, setIsScrolled]           = useState(false)
  const [mobileOpen, setMobileOpen]           = useState(false)
  const [openDropdown, setOpenDropdown]       = useState<string | null>(null)
  const [openMobileSection, setOpenMobileSection] = useState<string | null>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current)
    }
  }, [])

  const handleMouseEnter = useCallback((label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setOpenDropdown(label)
  }, [])

  const handleMouseLeave = useCallback(() => {
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 120)
  }, [])

  const closeMobile = () => {
    setMobileOpen(false)
    setOpenMobileSection(null)
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-white shadow-md' : 'bg-transparent backdrop-blur-sm'
      )}
    >
      <div className="container-max">
        <div className="flex h-16 lg:h-20 items-center justify-between">

          {/* ── Logo ─────────────────────────────────────── */}
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
            <Image
              src="/images/logo.png"
              alt="NYC Home Rehab Physical Therapy"
              width={42}
              height={42}
              className="object-contain"
            />
            <div className="hidden sm:block leading-none">
              <p className={cn(
                'text-sm font-bold transition-colors duration-300',
                isScrolled ? 'text-primary-500' : 'text-white'
              )}>
                NYC HOME REHAB
              </p>
              <p className="text-[10px] font-semibold text-[#E5B53F] uppercase tracking-wider mt-0.5">
                Physical Therapy
              </p>
            </div>
          </Link>

          {/* ── Desktop Nav ───────────────────────────────── */}
          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.dropdown && handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
              >
                {item.dropdown ? (
                  <button
                    className={cn(
                      'flex items-center gap-1.5 px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-200',
                      isScrolled
                        ? 'text-primary-500 hover:bg-gray-100'
                        : 'text-white hover:bg-white/10',
                      openDropdown === item.label &&
                        (isScrolled ? 'bg-gray-100' : 'bg-white/10')
                    )}
                    aria-expanded={openDropdown === item.label}
                    aria-haspopup="true"
                  >
                    {item.label}
                    <ChevronDown
                      size={13}
                      className={cn(
                        'transition-transform duration-300 opacity-70',
                        openDropdown === item.label && 'rotate-180 opacity-100'
                      )}
                    />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className={cn(
                      'flex items-center px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-200',
                      isScrolled
                        ? 'text-primary-500 hover:bg-gray-100'
                        : 'text-white hover:bg-white/10'
                    )}
                  >
                    {item.label}
                  </Link>
                )}

                {item.dropdown && (
                  <NavDropdown
                    isOpen={openDropdown === item.label}
                    config={item.dropdown}
                  />
                )}
              </div>
            ))}
          </nav>

          {/* ── Desktop CTA ───────────────────────────────── */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+13479970221"
              className={cn(
                'flex items-center gap-1.5 text-sm font-semibold transition-colors duration-200 hover:text-[#E5B53F]',
                isScrolled ? 'text-primary-500' : 'text-white'
              )}
            >
              <Phone size={15} />
              347-997-0221
            </a>
            <BookNowButton size="sm" />
          </div>

          {/* ── Mobile Toggle ─────────────────────────────── */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className={cn(
              'lg:hidden p-2 rounded-lg transition-colors duration-200',
              isScrolled ? 'text-primary-500 hover:bg-gray-100' : 'text-white hover:bg-white/10'
            )}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* ── Mobile Drawer ─────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden border-t border-gray-100 bg-white shadow-xl"
          >
            <div className="px-4 py-5">

              {/* Mobile logo row */}
              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-gray-100">
                <Image src="/images/logo.png" alt="NYC Home Rehab" width={36} height={36} className="object-contain" />
                <div className="leading-none">
                  <p className="text-sm font-bold text-primary-500">NYC HOME REHAB</p>
                  <p className="text-[10px] font-semibold text-[#E5B53F] uppercase tracking-wider mt-0.5">Physical Therapy</p>
                </div>
              </div>

              {/* Mobile nav items */}
              <nav className="flex flex-col gap-0.5 mb-5" aria-label="Mobile navigation">
                {navItems.map((item) => (
                  <div key={item.label}>
                    {item.dropdown ? (
                      <>
                        <button
                          onClick={() =>
                            setOpenMobileSection((prev) =>
                              prev === item.label ? null : item.label
                            )
                          }
                          className="w-full flex items-center justify-between px-3 py-3 rounded-xl text-sm font-semibold text-primary-500 hover:bg-gray-50 transition-colors"
                        >
                          {item.label}
                          <ChevronDown
                            size={15}
                            className={cn(
                              'transition-transform duration-300 text-gray-400',
                              openMobileSection === item.label && 'rotate-180'
                            )}
                          />
                        </button>

                        <AnimatePresence>
                          {openMobileSection === item.label && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <div className="pl-3 pb-1 flex flex-col gap-0.5">
                                {item.dropdown.items.map((sub, i) => {
                                  const Icon = sub.icon
                                  const isExt =
                                    sub.href.startsWith('tel:') ||
                                    sub.href.startsWith('mailto:') ||
                                    sub.href.startsWith('http')
                                  const cls =
                                    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-600 hover:text-primary-500 hover:bg-gray-50 transition-colors'
                                  const inner = (
                                    <>
                                      <Icon size={14} className="text-[#E5B53F] flex-shrink-0" />
                                      <span>{sub.title}</span>
                                    </>
                                  )
                                  return isExt ? (
                                    <a key={i} href={sub.href} onClick={closeMobile} className={cls}>
                                      {inner}
                                    </a>
                                  ) : (
                                    <Link key={i} href={sub.href} onClick={closeMobile} className={cls}>
                                      {inner}
                                    </Link>
                                  )
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={closeMobile}
                        className="flex items-center px-3 py-3 rounded-xl text-sm font-semibold text-primary-500 hover:bg-gray-50 transition-colors"
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}
              </nav>

              {/* Mobile CTA */}
              <div className="flex flex-col gap-3 pt-4 border-t border-gray-100">
                <a
                  href="tel:+13479970221"
                  className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold text-primary-500 bg-gray-50"
                >
                  <Phone size={16} className="text-[#E5B53F]" />
                  347-997-0221
                </a>
                <BookNowButton size="md" className="w-full" />
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
