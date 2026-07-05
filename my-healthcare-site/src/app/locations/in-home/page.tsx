import type { Metadata } from 'next'
import InHomeClient from './InHomeClient'

export const metadata: Metadata = {
  title: 'In-Home Physical Therapy NYC | NYC Home Rehab',
  description:
    'Licensed physical therapists come directly to your home across Manhattan, Brooklyn, and Queens. Expert, personalized in-home PT — no transportation required.',
}

export default function InHomePage() {
  return <InHomeClient />
}
