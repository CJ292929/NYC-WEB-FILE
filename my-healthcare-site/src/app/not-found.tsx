import Link from 'next/link'
import { Phone } from 'lucide-react'

export const metadata = {
  title: '404 — Page Not Found | NYC Home Rehab Physical Therapy',
}

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="bg-primary-600 h-16" />

      <div className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="text-center max-w-lg">
          <div className="text-9xl font-black text-primary-100 leading-none mb-4 select-none">
            404
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-primary-700 mb-4">
            Page Not Found
          </h1>
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
            Let&apos;s get you back on track.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link
              href="/"
              className="bg-primary-600 hover:bg-primary-500 text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-200"
            >
              Back to Home
            </Link>
            <Link
              href="/services"
              className="border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white font-semibold px-8 py-3 rounded-lg transition-all duration-200"
            >
              View Our Services
            </Link>
          </div>

          <p className="text-gray-500 text-sm flex items-center justify-center gap-2">
            Need help?{' '}
            <a
              href="tel:+13479970221"
              className="text-primary-600 hover:underline font-medium inline-flex items-center gap-1"
            >
              <Phone size={13} aria-hidden />
              347-997-0221
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
