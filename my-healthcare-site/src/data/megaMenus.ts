import type { LucideIcon } from 'lucide-react'
import {
  Activity,
  Users,
  Shield,
  MapPin,
  Phone,
  Home as HomeIcon,
} from 'lucide-react'

export interface MegaMenuItem {
  title: string
  href: string
}

export interface MegaMenuCategory {
  title: string
  icon: LucideIcon
  items: MegaMenuItem[]
}

export interface MegaMenuConfig {
  categories: MegaMenuCategory[]
}

export const homeMegaMenu: MegaMenuConfig = {
  categories: [
    {
      title: 'HOME',
      icon: HomeIcon,
      items: [
        { title: 'Home',             href: '/' },
        { title: 'Book Appointment', href: '/#book' },
      ],
    },
  ],
}

export const aboutMegaMenu: MegaMenuConfig = {
  categories: [
    {
      title: 'ABOUT US',
      icon: Users,
      items: [
        { title: 'About Us',               href: '/about' },
        { title: 'Our Mission & Vision',   href: '/about/mission-vision' },
        { title: 'Meet Our Therapists',    href: '/about/therapists' },
      ],
    },
  ],
}

export const servicesMegaMenu: MegaMenuConfig = {
  categories: [
    {
      title: 'OUR SERVICES',
      icon: Activity,
      items: [
        { title: 'All Services',              href: '/services' },
        { title: 'Home Physical Therapy',     href: '/services/home-based-physical-therapy' },
        { title: 'Neurological Rehab',        href: '/services/neurological-rehabilitation' },
        { title: 'Post-Surgical Rehab',       href: '/services/post-surgical-rehabilitation' },
        { title: 'Pelvic Floor Therapy',      href: '/services/pelvic-floor-therapy' },
        { title: 'Balance & Fall Prevention', href: '/services/balance-fall-prevention-training' },
        { title: 'Massage Therapy',           href: '/services/massage-therapy' },
      ],
    },
  ],
}

export const insuranceMegaMenu: MegaMenuConfig = {
  categories: [
    {
      title: 'INSURANCE',
      icon: Shield,
      items: [
        { title: 'Accepted Insurance', href: '/#insurance' },
        { title: 'Verify Insurance',   href: 'tel:+13479970221' },
      ],
    },
  ],
}

export const locationsMegaMenu: MegaMenuConfig = {
  categories: [
    {
      title: 'MANHATTAN',
      icon: MapPin,
      items: [
        { title: 'Midtown Manhattan', href: '/locations/clinics' },
      ],
    },
    {
      title: 'QUEENS',
      icon: MapPin,
      items: [
        { title: 'Woodside',                   href: '/locations/clinics' },
        { title: 'Astoria / Long Island City', href: '/locations/clinics' },
      ],
    },
    {
      title: 'BROOKLYN',
      icon: MapPin,
      items: [
        { title: 'In-Home Physical Therapy', href: '/locations/brooklyn' },
      ],
    },
  ],
}

export const contactMegaMenu: MegaMenuConfig = {
  categories: [
    {
      title: 'CONTACT US',
      icon: Phone,
      items: [
        { title: 'Contact Us',       href: '/#contact' },
        { title: 'Book Appointment', href: '/#book' },
      ],
    },
  ],
}
