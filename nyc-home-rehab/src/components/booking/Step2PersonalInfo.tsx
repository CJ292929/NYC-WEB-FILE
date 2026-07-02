'use client'

import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { createClient } from '@/lib/supabase/client'
import { useBookingStore } from '@/store/bookingStore'
import { step2Schema, type Step2Values } from '@/lib/validations/booking'
import LoadingSpinner from '@/components/shared/LoadingSpinner'

const GENDER_OPTIONS = ['Male', 'Female', 'Non-binary', 'Prefer not to say']
const RELATIONSHIP_OPTIONS = ['Self', 'Spouse', 'Parent', 'Child', 'Sibling', 'Other']

export default function Step2PersonalInfo() {
  const { personalInfo, setPersonalInfo, setCurrentStep } = useBookingStore()

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<Step2Values>({
    resolver: zodResolver(step2Schema),
    defaultValues: {
      ...personalInfo,
      state: personalInfo.state || 'NY',
      painLevel: personalInfo.painLevel || 5,
    },
  })

  // Pre-fill from Supabase profile
  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      if (!user) return
      const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single()
      if (profile) {
        if (profile.first_name) setValue('firstName', profile.first_name)
        if (profile.last_name) setValue('lastName', profile.last_name)
        if (profile.email) setValue('email', profile.email)
        if (profile.phone) setValue('phone', profile.phone)
        if (profile.date_of_birth) setValue('dateOfBirth', profile.date_of_birth)
        if (profile.gender) setValue('gender', profile.gender)
        if (profile.address) setValue('address', profile.address)
        if (profile.city) setValue('city', profile.city)
        if (profile.state) setValue('state', profile.state)
        if (profile.zip_code) setValue('zipCode', profile.zip_code)
        if (profile.emergency_contact_name) setValue('emergencyContactName', profile.emergency_contact_name)
        if (profile.emergency_contact_phone) setValue('emergencyContactPhone', profile.emergency_contact_phone)
        if (profile.emergency_contact_relationship) setValue('emergencyContactRelationship', profile.emergency_contact_relationship)
      }
    })
  }, [setValue])

  const onSubmit = (values: Step2Values) => {
    setPersonalInfo(values)
    setCurrentStep(3)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Personal Information</h1>
        <p className="mt-1 text-sm text-muted-foreground">Tell us about yourself so we can prepare for your visit</p>
      </div>

      {/* Basic Info */}
      <div className="card space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Basic Information</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">First name *</label>
            <input className="input" {...register('firstName')} />
            {errors.firstName && <p className="error-message">{errors.firstName.message}</p>}
          </div>
          <div>
            <label className="label">Last name *</label>
            <input className="input" {...register('lastName')} />
            {errors.lastName && <p className="error-message">{errors.lastName.message}</p>}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Date of birth *</label>
            <input type="date" className="input" {...register('dateOfBirth')} />
            {errors.dateOfBirth && <p className="error-message">{errors.dateOfBirth.message}</p>}
          </div>
          <div>
            <label className="label">Gender *</label>
            <select className="input" {...register('gender')}>
              <option value="">Select…</option>
              {GENDER_OPTIONS.map((g) => <option key={g} value={g.toLowerCase()}>{g}</option>)}
            </select>
            {errors.gender && <p className="error-message">{errors.gender.message}</p>}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Email *</label>
            <input type="email" className="input" {...register('email')} />
            {errors.email && <p className="error-message">{errors.email.message}</p>}
          </div>
          <div>
            <label className="label">Phone *</label>
            <input type="tel" className="input" {...register('phone')} />
            {errors.phone && <p className="error-message">{errors.phone.message}</p>}
          </div>
        </div>
      </div>

      {/* Address */}
      <div className="card space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Address</h2>
        <div>
          <label className="label">Street address *</label>
          <input className="input" placeholder="123 Main St, Apt 4B" {...register('address')} />
          {errors.address && <p className="error-message">{errors.address.message}</p>}
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-1">
            <label className="label">City *</label>
            <input className="input" {...register('city')} />
            {errors.city && <p className="error-message">{errors.city.message}</p>}
          </div>
          <div>
            <label className="label">State *</label>
            <input className="input" defaultValue="NY" {...register('state')} />
            {errors.state && <p className="error-message">{errors.state.message}</p>}
          </div>
          <div>
            <label className="label">ZIP *</label>
            <input className="input" placeholder="10001" {...register('zipCode')} />
            {errors.zipCode && <p className="error-message">{errors.zipCode.message}</p>}
          </div>
        </div>
      </div>

      {/* Emergency Contact */}
      <div className="card space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Emergency Contact</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Name *</label>
            <input className="input" {...register('emergencyContactName')} />
            {errors.emergencyContactName && <p className="error-message">{errors.emergencyContactName.message}</p>}
          </div>
          <div>
            <label className="label">Phone *</label>
            <input type="tel" className="input" {...register('emergencyContactPhone')} />
            {errors.emergencyContactPhone && <p className="error-message">{errors.emergencyContactPhone.message}</p>}
          </div>
        </div>
        <div>
          <label className="label">Relationship *</label>
          <select className="input" {...register('emergencyContactRelationship')}>
            <option value="">Select…</option>
            {RELATIONSHIP_OPTIONS.map((r) => <option key={r} value={r.toLowerCase()}>{r}</option>)}
          </select>
          {errors.emergencyContactRelationship && <p className="error-message">{errors.emergencyContactRelationship.message}</p>}
        </div>
      </div>

      {/* Medical Info */}
      <div className="card space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Medical Information</h2>
        <div>
          <label className="label">Primary complaint / reason for visit *</label>
          <textarea rows={3} className="input resize-none" placeholder="Describe your main concern or reason for seeking therapy…" {...register('primaryComplaint')} />
          {errors.primaryComplaint && <p className="error-message">{errors.primaryComplaint.message}</p>}
        </div>
        <div>
          <label className="label">Pain level (1–10) *</label>
          <input type="range" min={1} max={10} className="w-full accent-accent-500" {...register('painLevel', { valueAsNumber: true })} />
          {errors.painLevel && <p className="error-message">{errors.painLevel.message}</p>}
        </div>
        <div>
          <label className="label">Current medications <span className="text-muted-foreground">(optional)</span></label>
          <input className="input" placeholder="List any medications you are taking" {...register('currentMedications')} />
        </div>
        <div>
          <label className="label">Referring doctor <span className="text-muted-foreground">(optional)</span></label>
          <input className="input" placeholder="Dr. Name, Practice" {...register('referringDoctor')} />
        </div>
        <div>
          <label className="label">Treatment goals <span className="text-muted-foreground">(optional)</span></label>
          <textarea rows={2} className="input resize-none" placeholder="What do you hope to achieve with therapy?" {...register('treatmentGoals')} />
        </div>
      </div>

      <div className="flex gap-4">
        <button type="button" onClick={() => setCurrentStep(1)} className="btn-outline flex-1">← Back</button>
        <button type="submit" disabled={isSubmitting} className="btn-primary flex-1">
          {isSubmitting ? <LoadingSpinner size="sm" /> : 'Continue to Insurance →'}
        </button>
      </div>
    </form>
  )
}
