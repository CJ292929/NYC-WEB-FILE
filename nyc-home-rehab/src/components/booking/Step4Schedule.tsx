'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useBookingStore } from '@/store/bookingStore'
import { step4Schema, type Step4Values } from '@/lib/validations/booking'
import { generateTimeSlots } from '@/lib/utils'

const TIME_SLOTS = generateTimeSlots()

// Min date: tomorrow
function getMinDate() {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return d.toISOString().split('T')[0]
}

// Max date: 3 months out
function getMaxDate() {
  const d = new Date()
  d.setMonth(d.getMonth() + 3)
  return d.toISOString().split('T')[0]
}

function formatSlot(t: string) {
  const [h, m] = t.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${period}`
}

export default function Step4Schedule() {
  const { scheduleInfo, setScheduleInfo, setCurrentStep } = useBookingStore()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Step4Values>({
    resolver: zodResolver(step4Schema),
    defaultValues: scheduleInfo,
  })

  const onSubmit = (values: Step4Values) => {
    setScheduleInfo(values)
    setCurrentStep(5)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Schedule Your Appointment</h1>
        <p className="mt-1 text-sm text-muted-foreground">Choose your preferred date and time. Our team will confirm within 24 hours.</p>
      </div>

      <div className="card space-y-6">
        <div>
          <label className="label">Preferred date *</label>
          <input
            type="date"
            className="input"
            min={getMinDate()}
            max={getMaxDate()}
            {...register('preferredDate')}
          />
          {errors.preferredDate && <p className="error-message">{errors.preferredDate.message}</p>}
          <p className="mt-1 text-xs text-muted-foreground">Sunday availability by appointment only. Call 347-997-0221 to request a Sunday slot.</p>
        </div>

        <div>
          <label className="label">Preferred time *</label>
          <select className="input" {...register('preferredTime')}>
            <option value="">Select a time…</option>
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>{formatSlot(slot)}</option>
            ))}
          </select>
          {errors.preferredTime && <p className="error-message">{errors.preferredTime.message}</p>}
        </div>

        <div className="rounded-lg bg-accent-50 border border-accent-200 p-4 text-sm text-accent-700">
          <p className="font-semibold mb-1">What happens next?</p>
          <ul className="list-disc list-inside space-y-1 text-accent-600">
            <li>You&apos;ll receive a confirmation email with your booking reference</li>
            <li>Our team will call within 24 hours to confirm your appointment</li>
            <li>We&apos;ll verify your insurance benefits before your visit</li>
          </ul>
        </div>

        <div>
          <label className="label">Additional notes <span className="text-muted-foreground">(optional)</span></label>
          <textarea
            rows={3}
            className="input resize-none"
            placeholder="Any special requirements, accessibility needs, or notes for your therapist…"
            {...register('clientNotes')}
          />
          {errors.clientNotes && <p className="error-message">{errors.clientNotes.message}</p>}
        </div>
      </div>

      <div className="flex gap-4">
        <button type="button" onClick={() => setCurrentStep(3)} className="btn-outline flex-1">← Back</button>
        <button type="submit" className="btn-primary flex-1">Review Booking →</button>
      </div>
    </form>
  )
}
