import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import { Toaster } from 'react-hot-toast'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ChatBot from '@/components/chatbot/ChatBot'
import MetaPixelEvents from '@/components/MetaPixelEvents'
import ActivityNotification from '@/components/ActivityNotification'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const siteName = 'NYC Home Rehab Physical Therapy'
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://nychomerehab.com'
const siteDescription =
  'NYC Home Rehab Physical Therapy PLLC — Licensed physical therapists deliver expert in-home PT, outpatient clinic care, and telehealth across Manhattan, Brooklyn, and Queens. Medicare accepted. No referral needed. Founded by Dr. Jerome T. Rivera Jr., PT, DPT.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'NYC Home Rehab Physical Therapy | In-Home PT NYC',
    template: `%s | NYC Home Rehab Physical Therapy`,
  },
  description: siteDescription,
  keywords: [
    'NYC home physical therapy',
    'in-home physical therapy NYC',
    'home PT New York City',
    'physical therapist home visit NYC',
    'NYC Home Rehab Physical Therapy',
    'Dr Jerome Rivera physical therapy',
    'in-home PT Manhattan',
    'in-home PT Brooklyn Queens Manhattan',
    'physical therapy Midtown Manhattan',
    'physical therapy Woodside Queens',
    'physical therapy Astoria LIC',
    'Medicare physical therapy home NYC',
    'no referral physical therapy NYC',
    'direct access PT New York',
    'post-surgical home PT',
    'neurological rehabilitation NYC',
    'balance fall prevention NYC',
    'pelvic floor physical therapy NYC',
    'manual therapy NYC',
    'home physical therapy Astoria Sunnyside',
  ],
  authors: [{ name: 'Dr. Jerome T. Rivera Jr., PT, DPT' }],
  creator: 'NYC Home Rehab Physical Therapy PLLC',
  publisher: 'NYC Home Rehab Physical Therapy PLLC',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName,
    title: 'NYC Home Rehab Physical Therapy | In-Home PT Across Manhattan, Brooklyn & Queens',
    description: siteDescription,
    images: [
      {
        url: '/images/og-image.jpg', // TODO: Add a real 1200×630 OG image to /public/images/
        width: 1200,
        height: 630,
        alt: 'NYC Home Rehab Physical Therapy — In-Home PT NYC',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NYC Home Rehab Physical Therapy | In-Home PT NYC',
    description: siteDescription,
    images: ['/images/og-image.jpg'], // TODO: Same image as OG
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'PhysicalTherapy',
  name: 'NYC Home Rehab Physical Therapy PLLC',
  alternateName: 'NYC Home Rehab',
  description: siteDescription,
  url: siteUrl,
  logo: `${siteUrl}/images/logo.png`,
  telephone: '+13479970221',
  faxNumber: '+13478678922',
  email: 'info@nychomerehab.com',
  founder: {
    '@type': 'Person',
    name: 'Dr. Jerome T. Rivera Jr.',
    jobTitle: 'Doctor of Physical Therapy (PT, DPT)',
  },
  foundingDate: '2025',
  address: [
    {
      '@type': 'PostalAddress',
      name: 'Midtown Manhattan',
      streetAddress: '25 W 45th St, Suite 507',
      addressLocality: 'New York',
      addressRegion: 'NY',
      postalCode: '10036',
      addressCountry: 'US',
    },
    {
      '@type': 'PostalAddress',
      name: 'Woodside',
      streetAddress: '41-35 67th St, 1st Floor',
      addressLocality: 'Woodside',
      addressRegion: 'NY',
      postalCode: '11377',
      addressCountry: 'US',
    },
    {
      '@type': 'PostalAddress',
      name: 'Astoria / LIC',
      streetAddress: '23-08 30th Ave',
      addressLocality: 'Long Island City',
      addressRegion: 'NY',
      postalCode: '11102',
      addressCountry: 'US',
    },
  ],
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 40.7561364,
    longitude: -73.9806852,
  },
  areaServed: [
    'Manhattan, NY',
    'Brooklyn, NY',
    'Queens, NY',
    'Astoria, NY',
    'Long Island City, NY',
    'Woodside, NY',
    'Sunnyside, NY',
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '07:00',
      closes: '20:00',
    },
  ],
  sameAs: [
    'https://www.facebook.com/profile.php?id=61583018554318',
    'https://www.instagram.com/nychomerehab/',
  ],
  hasMap: 'https://maps.google.com/?q=25+W+45th+St,+New+York,+NY+10036',
  medicalSpecialty: 'PhysicalTherapy',
  availableService: [
    'Home-Based Physical Therapy',
    'Post-Surgical Rehabilitation',
    'Neurological Rehabilitation',
    'Balance and Fall Prevention',
    'Manual Therapy',
    'Pelvic Floor Vitality Program',
    'Therapeutic Exercise Programs',
    'Pain Management Therapy',
    'Spinal Decompression',
    'Acupuncture',
    'Massage Therapy',
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="icon" href="/favicon.ico" />
        {/* Google tag (gtag.js) */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-18308432454"
          strategy="afterInteractive"
        />
        <Script id="google-ads-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18308432454');
          `}
        </Script>
      </head>
      <body className={inter.className}>
        {/* Meta Pixel */}
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window,document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init','1082736540744901');
              fbq('track','PageView');
            `,
          }}
        />
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=1082736540744901&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        <MetaPixelEvents />
        <ActivityNotification />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 5000,
            style: { background: '#0A1F44', color: '#fff' },
          }}
        />
        <Navbar />
        {children}
        <Footer />
        <ChatBot />
      </body>
    </html>
  )
}
