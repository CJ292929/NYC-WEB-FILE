'use client'

import { CheckCircle2 } from 'lucide-react'

interface BookingSuccessProps {
  reference: string
  onClose: () => void
}

const STEPS = [
  'We verify your insurance coverage',
  'We review your medical information',
  'We call you to schedule your appointment',
]

export default function BookingSuccess({ reference, onClose }: BookingSuccessProps) {
  const phone = process.env.NEXT_PUBLIC_PHONE || '347-997-0221'

  return (
    <div
      className="animate-fade-up text-center py-8 px-4 space-y-6"
      role="alert"
      aria-live="polite"
    >
      {/* Animated checkmark */}
      <div className="flex justify-center">
        <CheckCircle2
          className="w-20 h-20 text-green-500 animate-checkmark"
          aria-hidden
        />
      </div>

      {/* Heading */}
      <div className="space-y-1">
        <h3 className="text-2xl font-bold text-gray-900">
          Your Information is Being Confirmed
        </h3>
      </div>

      {/* Reference number */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-xs text-gray-500 uppercase tracking-wide">Reference Number</p>
        <p className="text-xl font-bold text-[#0A1F44] font-mono mt-1">{reference}</p>
      </div>

      {/* Thank you + message */}
      <div className="space-y-2">
        <p className="text-base font-medium text-gray-700">
          Thank you for choosing NYC Home Rehab
        </p>
        <p className="text-sm text-gray-600 leading-relaxed max-w-sm mx-auto">
          Our team is reviewing your information. Once confirmed, we will call you
          within <strong>24 hours</strong> to schedule your appointment.
        </p>
      </div>

      {/* What happens next */}
      <div className="bg-gray-50 rounded-xl p-5 text-left space-y-3">
        <p className="text-sm font-semibold text-gray-900">What happens next:</p>
        {STEPS.map((step) => (
          <div key={step} className="flex items-start gap-3">
            <CheckCircle2
              className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5"
              aria-hidden
            />
            <span className="text-sm text-gray-700">{step}</span>
          </div>
        ))}
      </div>

      {/* Contact */}
      <div className="border-t border-gray-200 pt-5 space-y-1">
        <p className="text-sm text-gray-600">Need immediate assistance?</p>
        <a
          href={`tel:+1${phone.replace(/\D/g, '')}`}
          className="text-lg font-semibold text-[#0A1F44] hover:underline"
        >
          {phone}
        </a>
      </div>

      {/* Close button */}
      <button
        onClick={onClose}
        className="w-full bg-[#0A1F44] hover:bg-[#1B3A6B] text-white py-3 rounded-lg font-medium transition-colors duration-200"
        autoFocus
      >
        Close
      </button>
    </div>
  )
}
