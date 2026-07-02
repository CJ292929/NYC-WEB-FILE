'use client'

import { useEffect, useState } from 'react'
import { Activity, Hand, MessageCircle, Heart, Stethoscope, Home, MapPin, CheckCircle } from 'lucide-react'
import { useBookingStore } from '@/store/bookingStore'
import { createClient } from '@/lib/supabase/client'
import type { Service, LocationType } from '@/types'
import { cn } from '@/lib/utils'
import LoadingSpinner from '@/components/shared/LoadingSpinner'

const ICON_MAP: Record<string, React.ElementType> = {
  Activity, Hand, MessageCircle, Heart, Stethoscope,
  Home, Brain: Activity,
}

export default function Step1Service() {
  const { selectedService, locationType, setSelectedService, setLocationType, setCurrentStep } = useBookingStore()
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const supabase = createClient()
    supabase
      .from('services')
      .select('*')
      .eq('is_active', true)
      .order('display_order')
      .then(({ data }) => {
        if (data) setServices(data)
        setLoading(false)
      })
  }, [])

  const canProceed = selectedService !== null

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Choose Your Service</h1>
        <p className="mt-1 text-sm text-muted-foreground">Select the type of therapy you need</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <LoadingSpinner size="lg" className="text-accent-500" />
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 mb-8">
          {services.map((service) => {
            const Icon = ICON_MAP[service.icon ?? 'Activity'] ?? Activity
            const isSelected = selectedService?.id === service.id
            return (
              <button
                key={service.id}
                onClick={() => setSelectedService(service)}
                className={cn(
                  'card text-left transition-all hover:border-accent-300 hover:shadow-md',
                  isSelected && 'border-accent-500 bg-accent-50 ring-1 ring-accent-500'
                )}
              >
                <div className="flex items-start gap-4">
                  <div className={cn('rounded-lg p-2.5', isSelected ? 'bg-accent-500 text-white' : 'bg-muted text-accent-500')}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold text-foreground">{service.name}</p>
                      {isSelected && <CheckCircle className="h-4 w-4 shrink-0 text-accent-500 mt-0.5" />}
                    </div>
                    {service.short_description && (
                      <p className="mt-1 text-xs text-muted-foreground">{service.short_description}</p>
                    )}
                    <p className="mt-2 text-xs text-muted-foreground">
                      {service.duration_minutes} min · {service.is_insurance_covered ? 'Insurance accepted' : 'Private pay'}
                    </p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      )}

      {/* Location Type */}
      <div className="mb-8">
        <h2 className="text-base font-semibold text-foreground mb-4">How would you like to receive care?</h2>
        <div className="grid grid-cols-2 gap-4">
          {([
            { type: 'clinic' as LocationType, icon: MapPin, label: 'At a Clinic', desc: '3 NYC locations' },
            { type: 'home_visit' as LocationType, icon: Home, label: 'At My Home', desc: 'We come to you' },
          ]).map(({ type, icon: Icon, label, desc }) => (
            <button
              key={type}
              onClick={() => setLocationType(type)}
              className={cn(
                'card text-center transition-all hover:border-accent-300',
                locationType === type && 'border-accent-500 bg-accent-50 ring-1 ring-accent-500'
              )}
            >
              <Icon className={cn('mx-auto mb-2 h-6 w-6', locationType === type ? 'text-accent-500' : 'text-muted-foreground')} />
              <p className="text-sm font-semibold text-foreground">{label}</p>
              <p className="text-xs text-muted-foreground">{desc}</p>
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={() => setCurrentStep(2)}
        disabled={!canProceed}
        className="btn-primary w-full"
      >
        Continue to Personal Info →
      </button>
    </div>
  )
}
