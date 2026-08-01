'use client'

import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { BookingFormData } from '@/types/booking'
import { InsuranceCombobox } from '@/components/InsuranceCombobox'
import { trackCompleteRegistration } from '@/lib/metaPixel'

const schema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters').max(100),
  phone: z.string().min(10, 'Please enter a valid phone number').max(20),
  email: z.string().email('Please enter a valid email address'),
  dateOfBirth: z.string().refine((val) => {
    const date = new Date(val)
    return !isNaN(date.getTime()) && date < new Date()
  }, 'Please enter a valid date of birth'),
  insuranceProvider: z.string().min(1, 'Please select your insurance provider'),
  insuranceMemberId: z.string().min(3, 'Member ID must be at least 3 characters').max(50),
  reasonForPT: z.string().min(10, 'Please provide at least 10 characters').max(1000),
  otherInsurance: z.string().optional(),
  smsConsent: z.boolean().refine((val) => val === true, {
    message: 'Please confirm SMS consent to continue.',
  }),
}).superRefine((data, ctx) => {
  if (data.insuranceProvider === 'Others (Please Specify)' && !data.otherInsurance?.trim()) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'Please specify your insurance provider.',
      path: ['otherInsurance'],
    })
  }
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
    watch,
    setValue,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(schema),
    defaultValues: { smsConsent: false },
  })

  const watchedInsurance = watch('insuranceProvider')
  const showOtherInsurance = watchedInsurance === 'Others (Please Specify)'

  useEffect(() => {
    if (!showOtherInsurance) {
      setValue('otherInsurance', '', { shouldValidate: false })
    }
  }, [showOtherInsurance, setValue])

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
        trackCompleteRegistration()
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

      {/* Phone */}
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1.5">
          Phone Number <span className="text-red-500" aria-hidden>*</span>
        </label>
        <input
          id="phone"
          type="tel"
          placeholder="(555) 123-4567"
          disabled={isSubmitting}
          className={inputClass}
          aria-required="true"
          aria-invalid={!!errors.phone}
          {...register('phone')}
        />
        {errors.phone && (
          <p className="text-red-500 text-sm mt-1" role="alert">{errors.phone.message}</p>
        )}
        <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
          By providing a telephone number and submitting the form, you are consenting to be
          contacted by SMS text message and agreeing to our{' '}
          <Link href="/privacy-policy" className="text-blue-600 underline hover:text-blue-800 transition-colors">
            Privacy Policy
          </Link>
          . Message frequency may vary. Message and data rates may apply. Reply STOP to opt out
          of further messaging. Reply HELP for more information.
        </p>
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
          Email Address <span className="text-red-500" aria-hidden>*</span>
        </label>
        <input
          id="email"
          type="email"
          placeholder="you@example.com"
          disabled={isSubmitting}
          className={inputClass}
          aria-required="true"
          aria-invalid={!!errors.email}
          {...register('email')}
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1" role="alert">{errors.email.message}</p>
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

      {/* Other Insurance — shown only when "Others (Please Specify)" is selected */}
      {showOtherInsurance && (
        <div>
          <label htmlFor="otherInsurance" className="block text-sm font-medium text-gray-700 mb-1.5">
            Other Insurance Provider <span className="text-red-500" aria-hidden>*</span>
          </label>
          <input
            id="otherInsurance"
            type="text"
            placeholder="Please type the name of your insurance provider"
            disabled={isSubmitting}
            className={inputClass}
            aria-required="true"
            aria-invalid={!!errors.otherInsurance}
            {...register('otherInsurance')}
          />
          {errors.otherInsurance && (
            <p className="text-red-500 text-sm mt-1" role="alert">{errors.otherInsurance.message}</p>
          )}
        </div>
      )}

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

      {/* SMS Consent */}
      <div className="flex items-start gap-3">
        <input
          id="smsConsent"
          type="checkbox"
          disabled={isSubmitting}
          className="mt-1 w-4 h-4 flex-shrink-0 rounded border-gray-300 text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          {...register('smsConsent')}
        />
        <label htmlFor="smsConsent" className="text-xs text-gray-600 leading-relaxed">
          I agree to receive SMS text messages from NYC HOME REHAB Physical Therapy
          regarding my inquiry, appointment scheduling, reminders, and
          service-related updates. Message frequency may vary. Message and data
          rates may apply. Reply STOP to opt out and HELP for help. Consent is not
          a condition of receiving services. View our{' '}
          <Link href="/privacy-policy" className="text-blue-600 underline hover:text-blue-800 transition-colors">
            Privacy Policy
          </Link>{' '}
          and{' '}
          <Link href="/terms-and-conditions" className="text-blue-600 underline hover:text-blue-800 transition-colors">
            Terms and Conditions
          </Link>
          .
        </label>
      </div>
      {errors.smsConsent && (
        <p className="text-red-500 text-sm mt-1" role="alert">{errors.smsConsent.message}</p>
      )}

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
