import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import InsurancePaymentsFaqClient from './InsurancePaymentsFaqClient'

export const metadata: Metadata = {
  title: 'Understanding Your Out-of-Network Insurance Payments',
  description:
    'Received an insurance check or an Explanation of Benefits (EOB)? Learn what it means, whether you owe money, and what to do next.',
}

export default function InsurancePaymentsFaqPage() {
  return (
    <div className="pt-16">
      <PageHero
        badge="PATIENT FAQ"
        heading="Understanding Your Out-of-Network Insurance Payments"
        description="NYC Home Rehab Physical Therapy PLLC — Patient Frequently Asked Questions"
      />
      <InsurancePaymentsFaqClient />
    </div>
  )
}
