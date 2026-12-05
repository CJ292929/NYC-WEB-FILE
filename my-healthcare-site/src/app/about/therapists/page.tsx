import type { Metadata } from 'next'
import TherapistsClient from './TherapistsClient'

export const metadata: Metadata = {
  title: 'Meet Our Therapists | NYC Home Rehab Physical Therapy',
  description:
    'Meet our licensed physical therapists and massage therapist serving Manhattan, Brooklyn, and Queens, including Jonathan Choi, LMT, our Licensed Massage Therapist in Midtown Manhattan.',
}

export default function TherapistsPage() {
  return <TherapistsClient />
}
