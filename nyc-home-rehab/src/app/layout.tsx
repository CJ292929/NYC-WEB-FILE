import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'NYC Home Rehab Physical Therapy | Book Your Appointment',
    template: '%s | NYC Home Rehab PT',
  },
  description:
    'Book physical therapy, occupational therapy, speech therapy and home health services online. Serving all 5 NYC boroughs. Medicare & insurance accepted.',
  keywords: [
    'physical therapy NYC',
    'home physical therapy',
    'book PT appointment',
    'occupational therapy NYC',
    'speech therapy NYC',
    'Medicare physical therapy',
    'NYC home rehab',
  ],
  authors: [{ name: 'NYC Home Rehab Physical Therapy PLLC' }],
  creator: 'NYC Home Rehab Physical Therapy PLLC',
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://booking.nychomerehab.com'
  ),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'NYC Home Rehab Physical Therapy',
    title: 'NYC Home Rehab Physical Therapy | Book Your Appointment',
    description:
      'Book physical therapy services online. Serving all 5 NYC boroughs. Medicare & insurance accepted.',
  },
  robots: {
    index: false, // booking portal — not for public search indexing
    follow: false,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-white font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
