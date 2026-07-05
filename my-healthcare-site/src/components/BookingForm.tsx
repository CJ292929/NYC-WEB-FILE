'use client'

import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { BookingFormData } from '@/types/booking'
import { InsuranceCombobox } from '@/components/InsuranceCombobox'

const schema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters').max(100),
  dateOfBirth: z.string().refine((val) => {
    const date = new Date(val)
    return !isNaN(date.getTime()) && date < new Date()
  }, 'Please enter a valid date of birth'),
  insuranceProvider: z.string().min(1, 'Please select your insurance provider'),
  insuranceMemberId: z.string().min(3, 'Member ID must be at least 3 characters').max(50),
  reasonForPT: z.string().min(10, 'Please provide at least 10 characters').max(1000),
})

interface BookingFormProps {
  onSuccess: (reference: string) => void
}

export default function BookingForm({ onSuccess }: BookingFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const today = new Date().toISOString().split('T')[0]

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true)
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, pageSource: window.location.href }),
      })
      const json = await res.json()

      if (json.success) {
        toast.success('Your booking has been received!', { duration: 4000, icon: '✓' })
        reset()
        onSuccess(json.reference)
      } else {
        toast.error(json.message || 'Something went wrong. Please try again.')
        setIsSubmitting(false)
      }
    } catch {
      toast.error('Something went wrong. Please try again.')
      setIsSubmitting(false)
    }
  }

  const inputClass =
    'w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed'

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {/* Full Name */}
      <div>
        <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1.5">
          Full Name <span className="text-red-500" aria-hidden>*</span>
        </label>
        <input
          id="fullName"
          type="text"
          placeholder="John Smith"
          disabled={isSubmitting}
          className={inputClass}
          aria-required="true"
          aria-invalid={!!errors.fullName}
          {...register('fullName')}
        />
        {errors.fullName && (
          <p className="text-red-500 text-sm mt-1" role="alert">{errors.fullName.message}</p>
        )}
      </div>

      {/* Date of Birth */}
      <div>
        <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700 mb-1.5">
          Date of Birth <span className="text-red-500" aria-hidden>*</span>
        </label>
        <input
          id="dateOfBirth"
          type="date"
          max={today}
          disabled={isSubmitting}
          className={inputClass}
          aria-required="true"
          aria-invalid={!!errors.dateOfBirth}
          {...register('dateOfBirth')}
        />
        {errors.dateOfBirth && (
          <p className="text-red-500 text-sm mt-1" role="alert">{errors.dateOfBirth.message}</p>
        )}
      </div>

      {/* Insurance Provider */}
      <div>
        <label htmlFor="insuranceProvider" className="block text-sm font-medium text-gray-700 mb-1.5">
          Insurance Provider <span className="text-red-500" aria-hidden>*</span>
        </label>
        <Controller
          name="insuranceProvider"
          control={control}
          render={({ field }) => (
            <InsuranceCombobox
              value={field.value || ''}
              onChange={field.onChange}
              onBlur={field.onBlur}
              hasError={!!errors.insuranceProvider}
              inputClassName={`${inputClass} bg-white`}
              disabled={isSubmitting}
            />
          )}
        />
        {errors.insuranceProvider && (
          <p className="text-red-500 text-sm mt-1" role="alert">{errors.insuranceProvider.message}</p>
        )}
      </div>

      {/* Insurance Member ID */}
      <div>
        <label htmlFor="insuranceMemberId" className="block text-sm font-medium text-gray-700 mb-1.5">
          Insurance Member ID <span className="text-red-500" aria-hidden>*</span>
        </label>
        <input
          id="insuranceMemberId"
          type="text"
          placeholder="Your member ID number"
          disabled={isSubmitting}
          className={inputClass}
          aria-required="true"
          aria-invalid={!!errors.insuranceMemberId}
          {...register('insuranceMemberId')}
        />
        {errors.insuranceMemberId && (
          <p className="text-red-500 text-sm mt-1" role="alert">{errors.insuranceMemberId.message}</p>
        )}
      </div>

      {/* Reason for PT */}
      <div>
        <label htmlFor="reasonForPT" className="block text-sm font-medium text-gray-700 mb-1.5">
          Reason for Physical Therapy <span className="text-red-500" aria-hidden>*</span>
        </label>
        <textarea
          id="reasonForPT"
          rows={4}
          placeholder="Briefly describe why you need physical therapy..."
          disabled={isSubmitting}
          className={`${inputClass} resize-none`}
          aria-required="true"
          aria-invalid={!!errors.reasonForPT}
          {...register('reasonForPT')}
        />
        {errors.reasonForPT && (
          <p className="text-red-500 text-sm mt-1" role="alert">{errors.reasonForPT.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-[#0A1F44] hover:bg-[#1B3A6B] text-white py-3 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            Submitting...
          </>
        ) : (
          'Submit Booking Request'
        )}
      </button>
    </form>
  )
}
