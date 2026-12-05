'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { Phone, Mail, MapPin, Facebook, Instagram, MessageCircle, Loader2, CheckCircle } from 'lucide-react'
import { isValidEmail } from '@/lib/utils'

const QUICK_LINKS = [
  { label: 'Home', href: '/#home' },
  { label: 'About Us', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Testimonials', href: '/#testimonials' },
  { label: 'Contact', href: '/#contact' },
]

const SERVICE_LINKS = [
  { label: 'Home-Based Physical Therapy', href: '/services/home-based-physical-therapy' },
  { label: 'Post-Surgical Rehabilitation', href: '/services/post-surgical-rehabilitation' },
  { label: 'Neurological Rehabilitation', href: '/services/neurological-rehabilitation' },
  { label: 'Manual Therapy', href: '/services/manual-therapy' },
  { label: 'Balance & Fall Prevention', href: '/services/balance-fall-prevention-training' },
  { label: 'Pelvic Floor Vitality', href: '/services/pelvic-floor-vitality-program' },
  { label: 'Pain Management Therapy', href: '/services/pain-management-therapy' },
  { label: 'Therapeutic Exercise', href: '/services/therapeutic-exercise-programs' },
  { label: 'Massage Therapy', href: '/services/massage-therapy' },
]

const SOCIAL_LINKS = [
  {
    icon: Facebook,
    href: 'https://www.facebook.com/profile.php?id=61583018554318',
    label: 'Follow NYC Home Rehab on Facebook',
  },
  {
    icon: Instagram,
    href: 'https://www.instagram.com/nychomerehab/',
    label: 'Follow NYC Home Rehab on Instagram',
  },
  {
    icon: MessageCircle,
    href: 'https://wa.me/13479970221',
    label: 'Message us on WhatsApp',
  },
]

const LOCATIONS = [
  { name: 'Midtown', address: '25 W 45th St #507, NY 10036' },
  { name: 'Woodside', address: '41-35 67th St 1F, NY 11377' },
  { name: 'Astoria', address: '23-08 30th Ave, LIC NY 11102' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [newsletterState, setNewsletterState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [newsletterMsg, setNewsletterMsg] = useState('')

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isValidEmail(email)) {
      setNewsletterState('error')
      setNewsletterMsg('Please enter a valid email address.')
      return
    }
    setNewsletterState('loading')
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (data.success) {
        setNewsletterState('success')
        setNewsletterMsg(data.message)
        setEmail('')
      } else {
        throw new Error(data.message)
      }
    } catch (err) {
      setNewsletterState('error')
      setNewsletterMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    }
  }

  const year = new Date().getFullYear()

  return (
    <footer className="bg-primary-700 text-white" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Brand column */}
          <div className="lg:col-span-1 space-y-5">
            <div className="flex items-center gap-3">
              <div className="relative h-14 w-14 flex-shrink-0">
                <Image
                  src="/images/logo.png"
                  alt="NYC Home Rehab Physical Therapy Logo"
                  fill
                  className="object-contain"
                  sizes="56px"
                />
              </div>
              <div>
                <div className="font-bold text-lg leading-tight text-white">NYC Home Rehab</div>
                <div className="text-xs font-medium tracking-wider text-accent-400 leading-tight">
                  PHYSICAL THERAPY
                </div>
              </div>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed">
              Licensed physical therapists delivering expert in-home PT care across all five NYC
              boroughs. Founded by Dr. Jerome T. Rivera Jr., PT, DPT. Est. 2025.
            </p>

            <div className="text-xs text-gray-500">
              Medicare & commercial insurance accepted.
            </div>

            {/* Social icons */}
            <div className="flex gap-3">
              {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-accent-500 flex items-center justify-center transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent-400"
                >
                  <Icon size={16} aria-hidden />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-widest text-gray-400 mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {QUICK_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-gray-400 hover:text-accent-400 text-sm transition-colors duration-150 focus:outline-none focus:underline"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-widest text-gray-400 mb-5">
              Our Services
            </h3>
            <ul className="space-y-3">
              {SERVICE_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-gray-400 hover:text-accent-400 text-sm transition-colors duration-150 focus:outline-none focus:underline"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Locations + Newsletter */}
          <div className="space-y-6">
            {/* Contact */}
            <div>
              <h3 className="font-semibold text-sm uppercase tracking-widest text-gray-400 mb-4">
                Contact
              </h3>
              <ul className="space-y-2.5">
                <li>
                  <a href="tel:+13479970221" className="flex items-center gap-2 text-gray-400 hover:text-accent-400 text-sm transition-colors">
                    <Phone size={13} aria-hidden /> 347-997-0221 <span className="text-gray-500 text-xs">(Calls &amp; SMS)</span>
                  </a>
                </li>
                <li>
                  <a href="tel:+13152793131" className="flex items-center gap-2 text-gray-400 hover:text-accent-400 text-sm transition-colors">
                    <Phone size={13} aria-hidden /> 315-279-3131 <span className="text-gray-500 text-xs">(Call Only)</span>
                  </a>
                </li>
                <li>
                  <a href="tel:+13159532244" className="flex items-center gap-2 text-gray-400 hover:text-accent-400 text-sm transition-colors">
                    <Phone size={13} aria-hidden /> 315-953-2244 <span className="text-gray-500 text-xs">(Call Only)</span>
                  </a>
                </li>
                <li>
                  <a href="tel:+19177682898" className="flex items-center gap-2 text-gray-400 hover:text-accent-400 text-sm transition-colors">
                    <Phone size={13} aria-hidden /> 917-768-2898 <span className="text-gray-500 text-xs">(Call Only)</span>
                  </a>
                </li>
                <li className="flex items-center gap-2 text-gray-400 text-sm">
                  <Phone size={13} aria-hidden /> 347-867-8922 <span className="text-gray-500 text-xs">(Fax)</span>
                </li>
                <li>
                  <a href="mailto:info@nychomerehab.com" className="flex items-center gap-2 text-gray-400 hover:text-accent-400 text-sm transition-colors">
                    <Mail size={13} aria-hidden /> info@nychomerehab.com
                  </a>
                </li>
                {LOCATIONS.map(({ name, address }) => (
                  <li key={name} className="flex items-start gap-2 text-gray-400 text-xs">
                    <MapPin size={12} aria-hidden className="flex-shrink-0 mt-0.5 text-accent-500" />
                    <span><span className="text-gray-300 font-medium">{name}:</span> {address}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="font-semibold text-sm uppercase tracking-widest text-gray-400 mb-3">
                Health Tips Newsletter
              </h3>
              {newsletterState === 'success' ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-2 text-green-400 text-sm"
                  role="status"
                >
                  <CheckCircle size={15} />
                  {newsletterMsg}
                </motion.div>
              ) : (
                <form onSubmit={handleNewsletter} className="space-y-2" noValidate>
                  <div className="flex gap-2">
                    <input
                      type="email" value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="flex-1 bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-accent-400 focus:border-transparent"
                      aria-label="Email for newsletter" required
                    />
                    <button
                      type="submit" disabled={newsletterState === 'loading'}
                      className="bg-accent-500 hover:bg-accent-600 disabled:bg-accent-300 text-primary-700 font-semibold px-4 py-2 rounded-lg text-sm transition-colors duration-200 flex items-center gap-1 focus:outline-none focus:ring-2 focus:ring-accent-400"
                      aria-label="Subscribe to newsletter"
                    >
                      {newsletterState === 'loading' ? <Loader2 size={14} className="animate-spin" aria-hidden /> : 'Join'}
                    </button>
                  </div>
                  {newsletterState === 'error' && (
                    <p className="text-red-400 text-xs" role="alert">{newsletterMsg}</p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-white/60 text-sm">
          <p>
            &copy; {year} NYC Home Rehab Physical Therapy PLLC. All rights reserved.
          </p>
          <p className="text-white/50 text-xs">
            Licensed in New York State &middot; Medicare &amp; Insurance Accepted
          </p>
        </div>

        {/* Legal links */}
        <div className="pt-4 flex items-center justify-center gap-3 text-white/50 text-xs">
          <a
            href="/privacy-policy"
            className="hover:text-accent-400 transition-colors duration-150 focus:outline-none focus:underline"
          >
            Privacy Policy
          </a>
          <span aria-hidden="true">&middot;</span>
          <a
            href="/terms-and-conditions"
            className="hover:text-accent-400 transition-colors duration-150 focus:outline-none focus:underline"
          >
            Terms and Conditions
          </a>
          <span aria-hidden="true">&middot;</span>
          <a
            href="/insurance-payments-faq"
            className="hover:text-accent-400 transition-colors duration-150 focus:outline-none focus:underline"
          >
            Insurance Payments FAQ
          </a>
        </div>
      </div>
    </footer>
  )
}
