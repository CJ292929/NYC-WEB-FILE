'use client'

import { useState } from 'react'
import { Calendar } from 'lucide-react'
import BookingModal from './BookingModal'
import { trackLead } from '@/lib/metaPixel'

type Variant = 'primary' | 'outline' | 'white'
type Size = 'sm' | 'md' | 'lg'

interface BookNowButtonProps {
  variant?: Variant
  size?: Size
  text?: string
  className?: string
  icon?: boolean
  // legacy alias kept for compatibility
  label?: string
  // pre-fills the "Reason for Visit" field in the booking form with context (e.g. a service or provider name)
  defaultReason?: string
}

const variantStyles: Record<Variant, string> = {
  primary: 'bg-primary-600 text-white hover:bg-primary-500 shadow-md hover:shadow-lg',
  outline: 'border-2 border-primary-600 text-primary-600 bg-transparent hover:bg-primary-600 hover:text-white',
  white: 'bg-white text-primary-700 hover:bg-primary-50 shadow-md hover:shadow-lg',
}

const sizeStyles: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

const iconSizes: Record<Size, number> = {
  sm: 14,
  md: 16,
  lg: 18,
}

export default function BookNowButton({
  variant = 'primary',
  size = 'md',
  text,
  label,
  className = '',
  icon = true,
  defaultReason,
}: BookNowButtonProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const buttonText = text ?? label ?? 'Book Now'

  return (
    <>
      <button
        onClick={() => { trackLead(); setIsModalOpen(true) }}
        className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-300 cursor-pointer ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
        aria-label={buttonText}
      >
        {icon && <Calendar size={iconSizes[size]} aria-hidden />}
        {buttonText}
      </button>

      <BookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} defaultReason={defaultReason} />
    </>
  )
}
