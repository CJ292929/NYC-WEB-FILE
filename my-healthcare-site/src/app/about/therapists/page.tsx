import type { Metadata } from 'next'
import TherapistsClient from './TherapistsClient'

export const metadata: Metadata = {
  title: 'Meet Our Therapists | NYC Home Rehab Physical Therapy',
  description:
    'Meet our licensed physical therapists — Dr. Jerome Rivera (DPT, Founder), Carlo Peña (PT, CSCS), Blea Quiloan (PTA, DPT), and Dr. Cedric Baldeviso (DPT) — serving Manhattan, Brooklyn, and Queens.',
}

export default function TherapistsPage() {
  return <TherapistsClient />
}
