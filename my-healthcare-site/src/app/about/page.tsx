import type { Metadata } from 'next'
import AboutClient from './AboutClient'

export const metadata: Metadata = {
  title: 'About Us | NYC Home Rehab Physical Therapy',
  description:
    'Learn about NYC Home Rehab Physical Therapy — founded by Dr. Jerome T. Rivera Jr., PT, DPT. 15+ licensed therapists serving Manhattan, Brooklyn, and Queens with in-home, clinic, and telehealth PT.',
}

export default function AboutPage() {
  return <AboutClient />
}
