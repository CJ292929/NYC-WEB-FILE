import type { LucideIcon } from 'lucide-react'
import {
  Activity, Hand, MessageCircle, Heart, Stethoscope, Brain, Dumbbell, Home,
  Users, BookOpen, Target, Shield, FileCheck, Phone, Mail, MapPin, Calendar,
  Building2, HeartHandshake,
} from 'lucide-react'

export interface NavDropdownItem {
  title: string
  description: string
  href: string
  icon: LucideIcon
}

export interface NavFeatured {
  title: string
  description: string
  href: string
}

export interface NavDropdownConfig {
  title: string
  items: NavDropdownItem[]
  columns?: 1 | 2 | 3
  featured?: NavFeatured
}

export interface NavItem {
  label: string
  href: string
  dropdown?: NavDropdownConfig
}

export const aboutDropdown: NavDropdownConfig = {
  title: 'About Us',
  items: [
    {
      title: 'Our Mission',
      description: 'Our purpose, values, and commitment to care',
      href: '/',
      icon: Target,
    },
    {
      title: 'Meet Our Team',
      description: 'Licensed therapists ready to help you recover',
      href: '/',
      icon: Users,
    },
    {
      title: 'Why Choose Us',
      description: 'What makes NYC Home Rehab different',
      href: '/',
      icon: BookOpen,
    },
  ],
}

export const servicesDropdown: NavDropdownConfig = {
  title: 'Our Services',
  columns: 2,
  featured: {
    title: 'In-Home Care',
    description: 'Expert therapy delivered to your door — no travel required.',
    href: '/#services',
  },
  items: [
    { title: 'Physical Therapy',      description: 'Post-surgical and orthopedic rehab',      href: '/#services', icon: Activity },
    { title: 'Occupational Therapy',  description: 'Regain independence in daily tasks',       href: '/#services', icon: Hand },
    { title: 'Speech Therapy',        description: 'Speech, language & swallowing care',       href: '/#services', icon: MessageCircle },
    { title: 'Home Health Aide',      description: 'Daily living assistance at home',          href: '/#services', icon: Heart },
    { title: 'Skilled Nursing',       description: 'Medical monitoring by licensed nurses',    href: '/#services', icon: Stethoscope },
    { title: 'Neurological Rehab',    description: "Stroke, TBI, Parkinson's recovery",       href: '/#services', icon: Brain },
    { title: 'Sports Rehabilitation', description: 'Return-to-sport performance programs',     href: '/#services', icon: Dumbbell },
    { title: 'In-Home PT',            description: 'Full PT services at your residence',       href: '/#services', icon: Home },
  ],
}

export const insuranceDropdown: NavDropdownConfig = {
  title: 'Insurance',
  items: [
    { title: 'Accepted Providers', description: '20+ major insurance plans accepted',      href: '/#insurance',       icon: Shield },
    { title: 'Verify Coverage',    description: 'Check your benefits before your visit',   href: 'tel:+13479970221', icon: FileCheck },
    { title: 'No Insurance?',      description: 'Flexible payment plans available',        href: 'tel:+13479970221', icon: Phone },
  ],
}

export const locationsDropdown: NavDropdownConfig = {
  title: 'Our Locations',
  items: [
    { title: 'Midtown Manhattan', description: '25 W 45th St #507, New York, NY',        href: '/', icon: Building2 },
    { title: 'Woodside, Queens',  description: '41-35 67th St 1F, Queens, NY',           href: '/', icon: MapPin },
    { title: 'Astoria / LIC',     description: '23-08 30th Ave, Long Island City, NY',   href: '/', icon: MapPin },
    { title: 'In-Home Visits',    description: 'We come to you — all 5 boroughs',        href: '/#services', icon: HeartHandshake },
  ],
}

export const contactDropdown: NavDropdownConfig = {
  title: 'Get In Touch',
  items: [
    { title: 'Call Us',      description: '347-997-0221',         href: 'tel:+13479970221',                    icon: Phone },
    { title: 'Email Us',     description: 'Send us a message',    href: 'mailto:info@nychomerehab.com',        icon: Mail },
    { title: 'WhatsApp',     description: 'Chat on WhatsApp',     href: 'https://wa.me/13479970221',           icon: MessageCircle },
    { title: 'Book Online',  description: 'Schedule in minutes',  href: '/book',                               icon: Calendar },
  ],
}

export const navItems: NavItem[] = [
  { label: 'Home',       href: '/' },
  { label: 'About',      href: '/',           dropdown: aboutDropdown },
  { label: 'Services',   href: '/#services',  dropdown: servicesDropdown },
  { label: 'Insurance',  href: '/#insurance', dropdown: insuranceDropdown },
  { label: 'Locations',  href: '/',           dropdown: locationsDropdown },
  { label: 'Contact',    href: '/',           dropdown: contactDropdown },
]
