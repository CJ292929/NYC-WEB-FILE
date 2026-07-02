'use client'

import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/client'
import ClientHeader from '@/components/client/ClientHeader'
import LoadingSpinner from '@/components/shared/LoadingSpinner'
import { CheckCircle } from 'lucide-react'
import type { Profile } from '@/types'

const profileSchema = z.object({
  first_name: z.string().min(1, 'Required'),
  last_name: z.string().min(1, 'Required'),
  phone: z.string().optional().or(z.literal('')),
  date_of_birth: z.string().optional().or(z.literal('')),
  gender: z.string().optional().or(z.literal('')),
  address: z.string().optional().or(z.literal('')),
  city: z.string().optional().or(z.literal('')),
  state: z.string().optional().or(z.literal('')),
  zip_code: z.string().optional().or(z.literal('')),
  emergency_contact_name: z.string().optional().or(z.literal('')),
  emergency_contact_phone: z.string().optional().or(z.literal('')),
  emergency_contact_relationship: z.string().optional().or(z.literal('')),
})
type ProfileFormValues = z.infer<typeof profileSchema>

export default function ProfilePage() {
  const [loading, setLoading] = useState(true)
  const [saved, setSaved] = useState(false)

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
  })

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      if (!user) return
      const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single()
      if (profile) {
        reset({
          first_name: profile.first_name ?? '',
          last_name: profile.last_name ?? '',
          phone: profile.phone ?? '',
          date_of_birth: profile.date_of_birth ?? '',
          gender: profile.gender ?? '',
          address: profile.address ?? '',
          city: profile.city ?? '',
          state: profile.state ?? 'NY',
          zip_code: profile.zip_code ?? '',
          emergency_contact_name: profile.emergency_contact_name ?? '',
          emergency_contact_phone: profile.emergency_contact_phone ?? '',
          emergency_contact_relationship: profile.emergency_contact_relationship ?? '',
        })
      }
      setLoading(false)
    })
  }, [reset])

  const onSubmit = async (values: ProfileFormValues) => {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    await supabase.from('profiles').update(values).eq('id', user.id)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <LoadingSpinner size="lg" className="text-accent-500" />
      </div>
    )
  }

  return (
    <>
      <ClientHeader title="My Profile" />
      <main className="flex-1 p-6 max-w-2xl">
        {saved && (
          <div className="mb-6 flex items-center gap-2 rounded-lg bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-700">
            <CheckCircle className="h-4 w-4" />
            Profile saved successfully
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
          <div className="card space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Basic Information</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">First name *</label>
                <input className="input" {...register('first_name')} />
                {errors.first_name && <p className="error-message">{errors.first_name.message}</p>}
              </div>
              <div>
                <label className="label">Last name *</label>
                <input className="input" {...register('last_name')} />
                {errors.last_name && <p className="error-message">{errors.last_name.message}</p>}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Date of birth</label>
                <input type="date" className="input" {...register('date_of_birth')} />
              </div>
              <div>
                <label className="label">Gender</label>
                <select className="input" {...register('gender')}>
                  <option value="">Select…</option>
                  {['male', 'female', 'non-binary', 'prefer not to say'].map((g) => (
                    <option key={g} value={g}>{g.charAt(0).toUpperCase() + g.slice(1)}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="label">Phone</label>
              <input type="tel" className="input" {...register('phone')} />
            </div>
          </div>

          <div className="card space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Address</h2>
            <div>
              <label className="label">Street address</label>
              <input className="input" {...register('address')} />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-1">
                <label className="label">City</label>
                <input className="input" {...register('city')} />
              </div>
              <div>
                <label className="label">State</label>
                <input className="input" {...register('state')} />
              </div>
              <div>
                <label className="label">ZIP</label>
                <input className="input" {...register('zip_code')} />
              </div>
            </div>
          </div>

          <div className="card space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Emergency Contact</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Name</label>
                <input className="input" {...register('emergency_contact_name')} />
              </div>
              <div>
                <label className="label">Phone</label>
                <input type="tel" className="input" {...register('emergency_contact_phone')} />
              </div>
            </div>
            <div>
              <label className="label">Relationship</label>
              <input className="input" placeholder="e.g. Spouse, Parent" {...register('emergency_contact_relationship')} />
            </div>
          </div>

          <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
            {isSubmitting ? <LoadingSpinner size="sm" /> : 'Save Profile'}
          </button>
        </form>
      </main>
    </>
  )
}
