import type { Metadata } from 'next'
import BrooklynClient from './BrooklynClient'

export const metadata: Metadata = {
  title: 'Brooklyn In-Home Physical Therapy | NYC Home Rehab',
  description:
    'NYC Home Rehab provides licensed in-home physical therapy throughout Williamsburg, Brooklyn. Our therapists travel directly to your home for personalized rehabilitation and recovery.',
}

export default function BrooklynPage() {
  return <BrooklynClient />
}
