import Link from 'next/link'
import Image from 'next/image'
import { Phone, Mail, PhoneCall, MapPin, Facebook, Instagram, MessageCircle } from 'lucide-react'

const LOCATIONS = [
  { name: 'Midtown', address: '25 W 45th St #507, New York, NY 10036' },
  { name: 'Woodside', address: '41-35 67th St 1F, Queens, NY 11377' },
  { name: 'Astoria / LIC', address: '23-08 30th Ave, Long Island City, NY 11102' },
]

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-white">
      <div className="container-max py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <Image src="/images/logo.png" alt="NYC Home Rehab" width={40} height={40} className="object-contain" />
              <div>
                <p className="text-sm font-bold">NYC HOME REHAB</p>
                <p className="text-xs text-accent-300">PHYSICAL THERAPY</p>
              </div>
            </div>
            <p className="text-sm text-white/70 mb-6">
              Reclaim Comfort, Restore Confidence, Move Without Limits.
            </p>
            <div className="flex gap-3">
              <a href="https://www.facebook.com/profile.php?id=61583018554318" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="rounded-lg bg-white/10 p-2 hover:bg-white/20 transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="https://www.instagram.com/nychomerehab/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-lg bg-white/10 p-2 hover:bg-white/20 transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="https://wa.me/13479970221" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="rounded-lg bg-white/10 p-2 hover:bg-white/20 transition-colors">
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-accent-300">Quick Links</h3>
            <ul className="space-y-2 text-sm text-white/70">
              {['#services', '#insurance', '#testimonials', '#contact'].map((href) => (
                <li key={href}>
                  <a href={href} className="hover:text-white transition-colors capitalize">
                    {href.replace('#', '')}
                  </a>
                </li>
              ))}
              <li><Link href="/book" className="hover:text-white transition-colors">Book Appointment</Link></li>
              <li><Link href="/auth/login" className="hover:text-white transition-colors">Patient Portal</Link></li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-accent-300">Locations</h3>
            <ul className="space-y-4 text-sm text-white/70">
              {LOCATIONS.map((loc) => (
                <li key={loc.name} className="flex gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                  <div>
                    <p className="font-semibold text-white">{loc.name}</p>
                    <p>{loc.address}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-accent-300">Contact</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-accent-400" />
                <a href="tel:+13479970221" className="hover:text-white transition-colors">347-997-0221</a>
              </li>
              <li className="flex items-center gap-2">
                <PhoneCall className="h-4 w-4 text-accent-400" />
                <span>347-867-8922</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent-400" />
                <a href="mailto:info@nychomerehab.com" className="hover:text-white transition-colors">info@nychomerehab.com</a>
              </li>
            </ul>
            <div className="mt-6 rounded-lg bg-white/10 p-4 text-xs text-white/70">
              <p className="font-semibold text-white mb-1">Office Hours</p>
              <p>Mon–Fri: 8:00 AM – 6:00 PM</p>
              <p>Sat: 9:00 AM – 2:00 PM</p>
              <p>Sun: By Appointment</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-max flex flex-col gap-2 py-6 text-center text-xs text-white/40 sm:flex-row sm:justify-between sm:text-left">
          <p>© {new Date().getFullYear()} NYC Home Rehab Physical Therapy PLLC. All rights reserved.</p>
          <p>Founded 2025 by Dr. Jerome T. Rivera Jr., PT, DPT</p>
        </div>
      </div>
    </footer>
  )
}
