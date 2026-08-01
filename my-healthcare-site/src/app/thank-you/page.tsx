import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle2, Phone } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Thank You | NYC Home Rehab',
  robots: {
    index: false,
    follow: false,
  },
}

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-white flex flex-col">
      <div className="h-16" aria-hidden />

      <div className="flex-1 flex items-center justify-center px-4 py-16 sm:py-20 bg-gradient-to-b from-cream-light to-white">
        <div className="text-center max-w-lg w-full animate-fade-up">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <div className="relative h-16 w-16 sm:h-20 sm:w-20">
              <Image
                src="/images/logo.png"
                alt="NYC Home Rehab Physical Therapy Logo"
                fill
                className="object-contain"
                sizes="80px"
                priority
              />
            </div>
          </div>

          {/* Success checkmark */}
          <div className="flex justify-center mb-6">
            <CheckCircle2
              className="w-20 h-20 sm:w-24 sm:h-24 text-green-500 animate-checkmark"
              aria-hidden
            />
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-700 mb-3">
            Thank You!
          </h1>
          <p className="text-lg sm:text-xl font-medium text-primary-600 mb-6">
            Your appointment request has been successfully submitted.
          </p>

          {/* Body text */}
          <div className="space-y-4 mb-10">
            <p className="text-gray-600 text-base leading-relaxed">
              Thank you for choosing NYC Home Rehab.
            </p>
            <p className="text-gray-600 text-base leading-relaxed">
              Our team has successfully received your appointment request and will contact you
              shortly to confirm your appointment details.
            </p>
            <p className="text-gray-600 text-base leading-relaxed">
              If your request is urgent, please contact our office directly.
            </p>
          </div>

          {/* Primary CTA */}
          <div className="flex justify-center mb-8">
            <Link
              href="/"
              className="bg-primary-600 hover:bg-primary-500 text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-200"
            >
              Back to Home
            </Link>
          </div>

          {/* Optional info */}
          <div className="border-t border-gray-200 pt-6">
            <p className="text-gray-500 text-sm mb-1">Need immediate assistance?</p>
            <p className="text-gray-500 text-sm flex items-center justify-center gap-2">
              Please call our office during business hours.{' '}
              <a
                href="tel:+13479970221"
                className="text-primary-600 hover:underline font-medium inline-flex items-center gap-1"
              >
                <Phone size={13} aria-hidden />
                347-997-0221
              </a>
            </p>
            <p className="text-gray-500 text-sm mt-3 flex items-center justify-center gap-2">
              <Link href="/privacy-policy" className="text-primary-600 hover:underline">
                Privacy Policy
              </Link>
              <span aria-hidden>|</span>
              <Link href="/terms-and-conditions" className="text-primary-600 hover:underline">
                Terms & Conditions
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
