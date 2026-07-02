import type { Metadata } from 'next'
import Contact from '@/components/Contact'

export const metadata: Metadata = {
  title: 'Contact Us | NYC Home Rehab Physical Therapy',
  description:
    'Contact NYC Home Rehab Physical Therapy. Call 347-997-0221, email info@nychomerehab.com, or visit one of our 3 NYC clinic locations. We respond within 2 hours during business hours.',
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="h-20" aria-hidden />
      <Contact />
    </main>
  )
}
