import type { Metadata } from 'next'
import ClinicsClient from './ClinicsClient'

export const metadata: Metadata = {
  title: 'Clinic Locations | NYC Home Rehab Physical Therapy',
  description:
    'Visit NYC Home Rehab Physical Therapy at our Midtown Manhattan or Queens (Woodside & Astoria/LIC) clinics, or schedule in-home PT in Brooklyn. Open 7 days a week.',
}

export default function ClinicsPage() {
  return <ClinicsClient />
}
