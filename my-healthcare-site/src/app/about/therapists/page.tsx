import type { Metadata } from 'next'
import TherapistsClient from './TherapistsClient'

export const metadata: Metadata = {
  title: 'Meet Our Therapists | NYC Home Rehab Physical Therapy',
  description:
    'Meet our licensed physical therapists serving Manhattan, Brooklyn, and Queens.',
}

export default function TherapistsPage() {
  return <TherapistsClient />
}
