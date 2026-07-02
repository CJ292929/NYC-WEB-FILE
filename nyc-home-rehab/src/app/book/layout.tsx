import type { Metadata } from 'next'
import Link from 'next/link'
import { Phone } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Book an Appointment | NYC Home Rehab PT',
  description: 'Book your physical therapy appointment online. Medicare and insurance accepted.',
}

export default function BookLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-muted">
      {/* Top bar */}
      <header className="bg-primary-900 text-white">
        <div className="container-max flex h-14 items-center justify-between">
          <Link href="/" className="text-sm font-bold">
            NYC Home Rehab PT
          </Link>
          <a href="tel:+13479970221" className="flex items-center gap-1.5 text-xs text-white/80 hover:text-white">
            <Phone className="h-3.5 w-3.5" />
            Need help? 347-997-0221
          </a>
        </div>
      </header>
      {children}
    </div>
  )
}
