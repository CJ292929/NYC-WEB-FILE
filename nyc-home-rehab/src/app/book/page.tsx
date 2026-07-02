'use client'

import { useEffect } from 'react'
import { useBookingStore } from '@/store/bookingStore'
import BookingProgress from '@/components/booking/BookingProgress'
import Step1Service from '@/components/booking/Step1Service'
import Step2PersonalInfo from '@/components/booking/Step2PersonalInfo'
import Step3Insurance from '@/components/booking/Step3Insurance'
import Step4Schedule from '@/components/booking/Step4Schedule'
import Step5Review from '@/components/booking/Step5Review'
import BookingSuccess from '@/components/booking/BookingSuccess'

export default function BookingPage() {
  const { currentStep, submittedReference, reset } = useBookingStore()

  // Reset on mount for fresh starts (handles back-nav from success)
  useEffect(() => {
    if (submittedReference) {
      // Keep success state, don't reset
    }
  }, [submittedReference])

  if (submittedReference) {
    return <BookingSuccess reference={submittedReference} onBookAnother={reset} />
  }

  return (
    <>
      <BookingProgress currentStep={currentStep} />
      <div className="container-max py-8 lg:py-12">
        <div className="mx-auto max-w-2xl">
          {currentStep === 1 && <Step1Service />}
          {currentStep === 2 && <Step2PersonalInfo />}
          {currentStep === 3 && <Step3Insurance />}
          {currentStep === 4 && <Step4Schedule />}
          {currentStep === 5 && <Step5Review />}
        </div>
      </div>
    </>
  )
}
