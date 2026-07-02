'use client'

import { useState } from 'react'
import { useBookingStore } from '@/store/bookingStore'
import { createClient } from '@/lib/supabase/client'
import { formatDate, formatTime } from '@/lib/utils'
import LoadingSpinner from '@/components/shared/LoadingSpinner'
import { CheckCircle, Edit2 } from 'lucide-react'

function Row({ label, value }: { label: string; value: string | number | null | undefined }) {
  if (!value && value !== 0) return null
  return (
    <div className="flex justify-between gap-4 py-2 border-b border-border last:border-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-medium text-foreground text-right">{value}</span>
    </div>
  )
}

export default function Step5Review() {
  const store = useBookingStore()
  const { selectedService, locationType, personalInfo, insuranceInfo, scheduleInfo, setCurrentStep, setIsSubmitting, setSubmittedReference } = store
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    setError('')
    setIsSubmitting(true)

    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()

      const payload = {
        client_id: user?.id ?? null,
        service_id: selectedService?.id ?? null,
        location_type: locationType,
        preferred_date: scheduleInfo.preferredDate,
        preferred_time: scheduleInfo.preferredTime,
        session_type: 'initial' as const,
        primary_complaint: personalInfo.primaryComplaint,
        pain_level: personalInfo.painLevel,
        medical_conditions: personalInfo.medicalConditions,
        current_medications: personalInfo.currentMedications || null,
        referring_doctor: personalInfo.referringDoctor || null,
        treatment_goals: personalInfo.treatmentGoals || null,
        client_notes: scheduleInfo.clientNotes || null,
      }

      const { data, error: dbError } = await supabase
        .from('bookings')
        .insert(payload)
        .select('reference')
        .single()

      if (dbError) throw new Error(dbError.message)

      // Save insurance info if provided
      if (insuranceInfo.hasInsurance && insuranceInfo.providerName && user) {
        await supabase.from('insurance_info').upsert({
          profile_id: user.id,
          provider_name: insuranceInfo.providerName,
          policy_number: insuranceInfo.policyNumber,
          group_number: insuranceInfo.groupNumber || null,
          subscriber_name: insuranceInfo.subscriberName,
          subscriber_dob: insuranceInfo.subscriberDob || null,
          relationship: insuranceInfo.relationship,
        })
      }

      // Trigger confirmation email via API
      await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reference: data.reference,
          email: personalInfo.email,
          firstName: personalInfo.firstName,
          serviceName: selectedService?.name,
          preferredDate: scheduleInfo.preferredDate,
          preferredTime: scheduleInfo.preferredTime,
        }),
      })

      setSubmittedReference(data.reference)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Review Your Booking</h1>
        <p className="mt-1 text-sm text-muted-foreground">Please confirm all details before submitting</p>
      </div>

      {/* Service */}
      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Service</h2>
          <button onClick={() => setCurrentStep(1)} className="flex items-center gap-1 text-xs text-accent-500 hover:underline">
            <Edit2 className="h-3 w-3" /> Edit
          </button>
        </div>
        <Row label="Service" value={selectedService?.name} />
        <Row label="Location type" value={locationType === 'clinic' ? 'At a Clinic' : 'Home Visit'} />
        <Row label="Duration" value={`${selectedService?.duration_minutes} minutes`} />
      </div>

      {/* Schedule */}
      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Schedule</h2>
          <button onClick={() => setCurrentStep(4)} className="flex items-center gap-1 text-xs text-accent-500 hover:underline">
            <Edit2 className="h-3 w-3" /> Edit
          </button>
        </div>
        <Row label="Preferred date" value={formatDate(scheduleInfo.preferredDate)} />
        <Row label="Preferred time" value={formatTime(scheduleInfo.preferredTime)} />
        {scheduleInfo.clientNotes && <Row label="Notes" value={scheduleInfo.clientNotes} />}
      </div>

      {/* Personal */}
      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Personal Info</h2>
          <button onClick={() => setCurrentStep(2)} className="flex items-center gap-1 text-xs text-accent-500 hover:underline">
            <Edit2 className="h-3 w-3" /> Edit
          </button>
        </div>
        <Row label="Name" value={`${personalInfo.firstName} ${personalInfo.lastName}`} />
        <Row label="Email" value={personalInfo.email} />
        <Row label="Phone" value={personalInfo.phone} />
        <Row label="Primary complaint" value={personalInfo.primaryComplaint} />
      </div>

      {/* Insurance */}
      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Insurance</h2>
          <button onClick={() => setCurrentStep(3)} className="flex items-center gap-1 text-xs text-accent-500 hover:underline">
            <Edit2 className="h-3 w-3" /> Edit
          </button>
        </div>
        {insuranceInfo.hasInsurance ? (
          <>
            <Row label="Provider" value={insuranceInfo.providerName} />
            <Row label="Policy number" value={insuranceInfo.policyNumber} />
            <Row label="Subscriber" value={insuranceInfo.subscriberName} />
          </>
        ) : (
          <p className="text-sm text-muted-foreground">Private pay — no insurance</p>
        )}
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="flex gap-4">
        <button onClick={() => setCurrentStep(4)} className="btn-outline flex-1">← Back</button>
        <button onClick={handleSubmit} className="btn-primary flex-1 gap-2">
          <CheckCircle className="h-4 w-4" />
          Submit Booking
        </button>
      </div>

      <p className="text-center text-xs text-muted-foreground">
        By submitting, you agree that a care coordinator will contact you to confirm your appointment.
        Your information is protected under HIPAA.
      </p>
    </div>
  )
}
