import { redirect, notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Calendar, MapPin, Clock, Phone } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import ClientHeader from '@/components/client/ClientHeader'
import StatusBadge from '@/components/shared/StatusBadge'
import { formatDate, formatTime } from '@/lib/utils'

export default async function AppointmentDetailPage({ params }: { params: { id: string } }) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const { data: booking } = await supabase
    .from('bookings')
    .select('*, services(name, slug, duration_minutes)')
    .eq('id', params.id)
    .eq('client_id', user.id)
    .single()

  if (!booking) notFound()

  return (
    <>
      <ClientHeader title="Appointment Details" />
      <main className="flex-1 p-6 max-w-2xl">
        <Link href="/client/appointments" className="mb-6 inline-flex items-center gap-1.5 text-sm text-accent-500 hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back to Appointments
        </Link>

        <div className="card mb-4">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h2 className="text-lg font-bold text-foreground">{booking.services?.name ?? 'Physical Therapy'}</h2>
              <p className="text-sm font-mono text-muted-foreground">{booking.reference}</p>
            </div>
            <StatusBadge status={booking.status} />
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <Calendar className="h-4 w-4 text-accent-500" />
              <div>
                <p className="font-medium">{formatDate(booking.preferred_date)}</p>
                <p className="text-xs text-muted-foreground">Preferred date</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Clock className="h-4 w-4 text-accent-500" />
              <div>
                <p className="font-medium">{formatTime(booking.preferred_time)}</p>
                <p className="text-xs text-muted-foreground">Preferred time</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <MapPin className="h-4 w-4 text-accent-500" />
              <div>
                <p className="font-medium">{booking.location_type === 'clinic' ? 'At a Clinic' : 'Home Visit'}</p>
                <p className="text-xs text-muted-foreground">Location type</p>
              </div>
            </div>
          </div>
        </div>

        {booking.primary_complaint && (
          <div className="card mb-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3">Medical Details</h3>
            <p className="text-sm text-foreground"><span className="font-medium">Complaint: </span>{booking.primary_complaint}</p>
            {booking.pain_level && <p className="mt-1 text-sm text-foreground"><span className="font-medium">Pain level: </span>{booking.pain_level}/10</p>}
            {booking.treatment_goals && <p className="mt-1 text-sm text-foreground"><span className="font-medium">Goals: </span>{booking.treatment_goals}</p>}
          </div>
        )}

        {booking.admin_notes && (
          <div className="card mb-4 bg-blue-50 border-blue-200">
            <h3 className="text-sm font-bold text-blue-700 mb-2">Note from Your Care Team</h3>
            <p className="text-sm text-blue-800">{booking.admin_notes}</p>
          </div>
        )}

        <div className="rounded-lg bg-muted p-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">Questions about your appointment?</p>
          <a href="tel:+13479970221" className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-500 hover:underline">
            <Phone className="h-4 w-4" /> 347-997-0221
          </a>
        </div>
      </main>
    </>
  )
}
