'use client'

import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useBookingStore } from '@/store/bookingStore'
import { step3Schema, type Step3Values } from '@/lib/validations/booking'
import { createClient } from '@/lib/supabase/client'
import type { InsuranceProvider } from '@/types'
import { cn } from '@/lib/utils'

export default function Step3Insurance() {
  const { insuranceInfo, setInsuranceInfo, setCurrentStep } = useBookingStore()
  const [providers, setProviders] = useState<InsuranceProvider[]>([])

  useEffect(() => {
    const supabase = createClient()
    supabase.from('insurance_providers').select('*').eq('is_active', true).order('display_order')
      .then(({ data }) => { if (data) setProviders(data) })
  }, [])

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<Step3Values>({
    resolver: zodResolver(step3Schema),
    defaultValues: insuranceInfo,
  })

  const hasInsurance = watch('hasInsurance')

  const onSubmit = (values: Step3Values) => {
    setInsuranceInfo(values)
    setCurrentStep(4)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Insurance Information</h1>
        <p className="mt-1 text-sm text-muted-foreground">We accept Medicare and most major insurance plans</p>
      </div>

      <div className="card">
        <div className="flex items-center gap-4 mb-6">
          <button
            type="button"
            onClick={() => { setInsuranceInfo({ hasInsurance: true }) }}
            className={cn('flex-1 rounded-lg border-2 py-3 text-sm font-semibold transition-all', hasInsurance ? 'border-accent-500 bg-accent-50 text-accent-600' : 'border-border text-muted-foreground hover:border-accent-300')}
          >
            I have insurance
          </button>
          <button
            type="button"
            onClick={() => { setInsuranceInfo({ hasInsurance: false }) }}
            className={cn('flex-1 rounded-lg border-2 py-3 text-sm font-semibold transition-all', !hasInsurance ? 'border-accent-500 bg-accent-50 text-accent-600' : 'border-border text-muted-foreground hover:border-accent-300')}
          >
            I&apos;ll pay privately
          </button>
        </div>

        {hasInsurance && (
          <div className="space-y-4">
            <div>
              <label className="label">Insurance provider *</label>
              <select className="input" {...register('providerName')}>
                <option value="">Select provider…</option>
                {providers.map((p) => <option key={p.id} value={p.name}>{p.name}</option>)}
                <option value="Other">Other</option>
              </select>
              {errors.providerName && <p className="error-message">{errors.providerName.message}</p>}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Policy number *</label>
                <input className="input" placeholder="ABC123456789" {...register('policyNumber')} />
                {errors.policyNumber && <p className="error-message">{errors.policyNumber.message}</p>}
              </div>
              <div>
                <label className="label">Group number <span className="text-muted-foreground">(optional)</span></label>
                <input className="input" {...register('groupNumber')} />
              </div>
            </div>
            <div>
              <label className="label">Subscriber name *</label>
              <input className="input" placeholder="Name on the insurance card" {...register('subscriberName')} />
              {errors.subscriberName && <p className="error-message">{errors.subscriberName.message}</p>}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Subscriber date of birth</label>
                <input type="date" className="input" {...register('subscriberDob')} />
              </div>
              <div>
                <label className="label">Patient relationship</label>
                <select className="input" {...register('relationship')}>
                  {['self', 'spouse', 'child', 'other'].map((r) => (
                    <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {!hasInsurance && (
          <div className="rounded-lg bg-muted p-4 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground mb-1">Private Pay</p>
            <p>Our care coordinator will contact you with a cost estimate before your appointment. We offer flexible payment options.</p>
          </div>
        )}
      </div>

      <div className="flex gap-4">
        <button type="button" onClick={() => setCurrentStep(2)} className="btn-outline flex-1">← Back</button>
        <button type="submit" className="btn-primary flex-1">Continue to Schedule →</button>
      </div>
    </form>
  )
}
