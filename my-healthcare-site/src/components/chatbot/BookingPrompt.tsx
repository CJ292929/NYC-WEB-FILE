'use client'

import { Calendar } from 'lucide-react'
import BookNowButton from '@/components/BookNowButton'

interface Props {
  onCallbackRequest: () => void
}

export default function BookingPrompt({ onCallbackRequest }: Props) {
  return (
    <div className="bg-cream-light border-2 border-accent-400 rounded-xl p-4 my-2 mx-1">
      <div className="flex items-center gap-2 mb-2">
        <Calendar size={17} className="text-accent-500 flex-shrink-0" />
        <span className="font-bold text-primary-700 text-sm">Ready to Book?</span>
      </div>
      <p className="text-gray-600 text-xs mb-3 leading-relaxed">
        Schedule your appointment now or have us call you back.
      </p>
      <div className="flex flex-col gap-2">
        <BookNowButton
          size="sm"
          variant="primary"
          text="Book Appointment Now"
          className="w-full justify-center !text-xs !py-2"
        />
        <button
          onClick={onCallbackRequest}
          className="w-full border-2 border-primary-600 text-primary-600 hover:bg-primary-50 font-semibold px-4 py-2 rounded-lg text-xs transition-colors"
        >
          Request a Callback
        </button>
      </div>
    </div>
  )
}
