'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, CheckCircle, AlertCircle, Loader2, Printer } from 'lucide-react'
import { useContact } from '@/hooks/useContact'
import { ContactFormData } from '@/types'

const LOCATIONS = [
  {
    name: 'Midtown Manhattan',
    address: '25 W 45th St, Suite 507',
    city: 'New York, NY 10036',
    mapUrl: 'https://maps.google.com/?q=25+W+45th+St,+New+York,+NY+10036',
  },
  {
    name: 'Woodside, Queens',
    address: '41-35 67th St, 1st Floor',
    city: 'Woodside, NY 11377',
    mapUrl: 'https://maps.google.com/?q=41-35+67th+St,+Woodside,+NY+11377',
  },
  {
    name: 'Astoria / LIC',
    address: '23-08 30th Ave',
    city: 'Long Island City, NY 11102',
    mapUrl: 'https://maps.google.com/?q=23-08+30th+Ave,+Long+Island+City,+NY+11102',
  },
]

const CONTACT_DETAILS = [
  { icon: Phone,   label: 'Office — Calls & SMS', value: '347-997-0221',            href: 'tel:+13479970221' },
  { icon: Phone,   label: 'Phone (Call Only)',    value: '315-279-3131',            href: 'tel:+13152793131' },
  { icon: Phone,   label: 'Phone (Call Only)',    value: '315-953-2244',            href: 'tel:+13159532244' },
  { icon: Phone,   label: 'Phone (Call Only)',    value: '917-768-2898',            href: 'tel:+19177682898' },
  { icon: Printer, label: 'Fax',   value: '347-867-8922',                           href: null },
  { icon: Mail,    label: 'Email', value: 'info@nychomerehab.com',                  href: 'mailto:info@nychomerehab.com' },
  { icon: Clock,   label: 'Hours', value: 'Mon–Sun · Early morning & evening hours available', href: null },
]

const INITIAL_FORM: ContactFormData = {
  name: '',
  email: '',
  phone: '',
  message: '',
  smsConsent: false,
}

export default function Contact() {
  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM)
  const { submit, isLoading, isSuccess, isError, errorMessage, reset } = useContact()
  const consentRef = useRef<HTMLInputElement>(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleConsentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, smsConsent: e.target.checked }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.smsConsent) {
      consentRef.current?.reportValidity()
      return
    }
    const ok = await submit(form)
    if (ok) setForm(INITIAL_FORM)
  }

  return (
    <section
      id="contact"
      className="bg-gradient-to-b from-cream-light to-white"
      ref={ref}
      aria-label="Contact us"
    >
      {/* ── Hero header ──────────────────────────────────────────────────────── */}
      <div
        style={{
          minHeight: '420px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 'clamp(60px, 8vw, 80px) 24px clamp(40px, 5vw, 60px)',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ width: 'min(1100px, 100%)', textAlign: 'center' }}
        >
          <h1
            style={{
              display: 'block',
              height: 'auto',
              overflow: 'visible',
              maxWidth: '1000px',
              margin: '0 auto 24px',
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              lineHeight: 1.2,
              fontWeight: 800,
              paddingBottom: '0.15em',
              textWrap: 'balance',
              wordBreak: 'normal',
              overflowWrap: 'break-word',
            }}
            className="text-primary-700"
          >
            Contact{' '}
            <span
              className="bg-gradient-to-r from-accent-500 to-accent-400 bg-clip-text text-transparent italic"
              style={{ paddingTop: '0.05em', paddingBottom: '0.15em' }}
            >
              NYC Home Rehab
            </span>{' '}
            PT
          </h1>
          <p
            style={{
              maxWidth: '720px',
              margin: '0 auto',
              fontSize: 'clamp(1rem, 1.3vw, 1.3rem)',
              lineHeight: 1.7,
            }}
            className="text-gray-600"
          >
            3 convenient NYC locations — or we come to you. Reach us by phone, email, or the form
            below. We typically respond within 2 hours during business hours.
          </p>
        </motion.div>
      </div>

      {/* ── Main content: info + form ─────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 md:pb-20">
        <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto items-start">

          {/* LEFT: Contact info + Locations */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-2 space-y-4"
          >
            {/* Contact detail cards */}
            {CONTACT_DETAILS.map(({ icon: Icon, label, value, href }) => (
              <div
                key={label}
                className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border-l-4 border-accent-400 flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-700 to-primary-900 flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-accent-400" aria-hidden />
                </div>
                <div>
                  <div className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-0.5">
                    {label}
                  </div>
                  {href ? (
                    <a
                      href={href}
                      className="text-primary-700 font-semibold text-sm hover:text-accent-500 transition-colors"
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="text-primary-700 font-semibold text-sm">{value}</span>
                  )}
                </div>
              </div>
            ))}

            {/* Locations */}
            <div className="pt-2">
              <h3 className="text-primary-700 font-black text-lg mb-4 flex items-center gap-2">
                <MapPin size={18} className="text-accent-500" aria-hidden />
                Our Locations
              </h3>
              <div className="space-y-3">
                {LOCATIONS.map(({ name, address, city, mapUrl }) => (
                  <a
                    key={name}
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 p-4 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-transparent hover:border-accent-300 group"
                    aria-label={`Get directions to ${name}`}
                  >
                    <div className="w-10 h-10 rounded-full bg-accent-50 group-hover:bg-accent-500 flex items-center justify-center flex-shrink-0 transition-all duration-300">
                      <MapPin size={16} className="text-accent-500 group-hover:text-white transition-colors" aria-hidden />
                    </div>
                    <div>
                      <div className="font-bold text-primary-700 text-sm group-hover:text-accent-600 transition-colors">
                        {name}
                      </div>
                      <div className="text-gray-500 text-xs mt-0.5">{address}</div>
                      <div className="text-gray-500 text-xs">{city}</div>
                      <div className="text-accent-500 text-xs font-semibold mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        Get Directions →
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="lg:col-span-3"
          >
            <div className="relative bg-gradient-to-br from-primary-900 to-primary-700 p-10 rounded-3xl shadow-2xl overflow-hidden">
              {/* Gold top line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent-500 to-transparent" aria-hidden />
              {/* Decorative blob */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-accent-400/10 rounded-full blur-3xl pointer-events-none" aria-hidden />

              <h2 className="text-white text-2xl font-black mb-1 relative">Send Us a Message</h2>
              <p className="text-white/60 text-sm mb-8 relative">
                Tell us about your condition and we&apos;ll match you with the right therapist.
              </p>

              {/* Success State */}
              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-500/20 border border-green-400/40 rounded-2xl p-6 flex items-start gap-4 mb-6"
                  role="alert"
                >
                  <CheckCircle size={22} className="text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-white mb-1">Message Sent!</h3>
                    <p className="text-white/70 text-sm">
                      Thank you for reaching out. We&apos;ll contact you within 2 hours during business hours.
                    </p>
                    <button onClick={reset} className="text-accent-400 hover:text-white text-sm font-semibold mt-2 underline">
                      Send another message
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Error State */}
              {isError && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-red-500/20 border border-red-400/40 rounded-2xl p-4 flex items-start gap-3 mb-6"
                  role="alert"
                >
                  <AlertCircle size={20} className="text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="text-red-200 text-sm">{errorMessage}</p>
                </motion.div>
              )}

              {!isSuccess && (
                <form onSubmit={handleSubmit} noValidate className="space-y-4 relative">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-2">
                        Full Name <span className="text-accent-400">*</span>
                      </label>
                      <input
                        id="name" name="name" type="text" required autoComplete="name"
                        placeholder="Jane Smith"
                        value={form.name} onChange={handleChange}
                        className="w-full px-5 py-4 bg-white/10 backdrop-blur border border-white/20 rounded-xl text-white placeholder-white/40 focus:border-accent-400 focus:outline-none focus:ring-1 focus:ring-accent-400 transition-colors"
                        aria-required="true"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-2">
                        Phone <span className="text-accent-400">*</span>
                      </label>
                      <input
                        id="phone" name="phone" type="tel" required autoComplete="tel"
                        placeholder="(347) 000-0000"
                        value={form.phone} onChange={handleChange}
                        className="w-full px-5 py-4 bg-white/10 backdrop-blur border border-white/20 rounded-xl text-white placeholder-white/40 focus:border-accent-400 focus:outline-none focus:ring-1 focus:ring-accent-400 transition-colors"
                        aria-required="true"
                      />
                      <p className="mt-2 text-xs text-white/65 leading-relaxed">
                        By providing a telephone number and submitting the form, you are
                        consenting to be contacted by SMS text message and agreeing to our{' '}
                        <Link href="/privacy-policy" className="text-accent-400 underline hover:text-white transition-colors">
                          Privacy Policy
                        </Link>
                        . Message frequency may vary. Message and data rates may apply. Reply
                        STOP to opt out of further messaging. Reply HELP for more information.
                      </p>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-2">
                      Email Address <span className="text-accent-400">*</span>
                    </label>
                    <input
                      id="email" name="email" type="email" required autoComplete="email"
                      placeholder="jane@example.com"
                      value={form.email} onChange={handleChange}
                      className="w-full px-5 py-4 bg-white/10 backdrop-blur border border-white/20 rounded-xl text-white placeholder-white/40 focus:border-accent-400 focus:outline-none focus:ring-1 focus:ring-accent-400 transition-colors"
                      aria-required="true"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-2">
                      Message <span className="text-accent-400">*</span>
                    </label>
                    <textarea
                      id="message" name="message" required rows={5}
                      placeholder="Tell us about your condition, the type of therapy you need, your preferred location (home or clinic), and any questions..."
                      value={form.message} onChange={handleChange}
                      className="w-full px-5 py-4 bg-white/10 backdrop-blur border border-white/20 rounded-xl text-white placeholder-white/40 focus:border-accent-400 focus:outline-none focus:ring-1 focus:ring-accent-400 transition-colors resize-none"
                      aria-required="true"
                    />
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      id="smsConsent"
                      name="smsConsent"
                      type="checkbox"
                      required
                      checked={form.smsConsent}
                      onChange={handleConsentChange}
                      ref={consentRef}
                      className="mt-1 w-4 h-4 flex-shrink-0 rounded border-white/30 bg-white/10 text-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-400 focus:ring-offset-2 focus:ring-offset-primary-900"
                    />
                    <label htmlFor="smsConsent" className="text-xs text-white/65 leading-relaxed">
                      I agree to receive SMS text messages from NYC HOME REHAB Physical Therapy
                      regarding my inquiry, appointment scheduling, reminders, and
                      service-related updates. Message frequency may vary. Message and data
                      rates may apply. Reply STOP to opt out and HELP for help. Consent is not
                      a condition of receiving services. View our{' '}
                      <Link href="/privacy-policy" className="text-accent-400 underline hover:text-white transition-colors">
                        Privacy Policy
                      </Link>{' '}
                      and{' '}
                      <Link href="/terms-and-conditions" className="text-accent-400 underline hover:text-white transition-colors">
                        Terms and Conditions
                      </Link>
                      .
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-4 bg-gradient-to-r from-accent-400 to-accent-500 hover:from-white hover:to-white text-primary-900 font-black text-lg rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center justify-center gap-2 disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-accent-400 focus:ring-offset-2 focus:ring-offset-primary-900"
                    aria-busy={isLoading}
                  >
                    {isLoading ? (
                      <><Loader2 size={20} className="animate-spin" aria-hidden /> Sending...</>
                    ) : (
                      'Send Message →'
                    )}
                  </button>

                  <p className="text-xs text-white/65 text-center">
                    Or call us directly at{' '}
                    <a href="tel:+13479970221" className="text-accent-400 font-semibold hover:text-white transition-colors">
                      347-997-0221
                    </a>
                    {' '}— we answer 7 days a week.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
