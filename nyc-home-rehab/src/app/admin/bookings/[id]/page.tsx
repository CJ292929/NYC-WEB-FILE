'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import type { Booking, BookingStatus } from '@/types'
import StatusBadge from '@/components/shared/StatusBadge'
import LoadingSpinner from '@/components/shared/LoadingSpinner'
import { formatDate, formatTime } from '@/lib/utils'
import { ArrowLeft, Save } from 'lucide-react'
import Link from 'next/link'

const STATUS_OPTIONS: BookingStatus[] = ['pending', 'confirmed', 'completed', 'cancelled', 'rescheduled']

export default function AdminBookingDetailPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [booking, setBooking] = useState<Booking | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState<BookingStatus>('pending')
  const [adminNotes, setAdminNotes] = useState('')
  const [confirmedDate, setConfirmedDate] = useState('')
  const [confirmedTime, setConfirmedTime] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const supabase = createClient()
    supabase
      .from('bookings')
      .select('*, profiles(first_name, last_name, email, phone), services(name, duration_minutes)')
      .eq('id', id)
      .single()
      .then(({ data }) => {
        if (data) {
          setBooking(data)
          setStatus(data.status)
          setAdminNotes(data.admin_notes ?? '')
          setConfirmedDate(data.confirmed_date ?? '')
          setConfirmedTime(data.confirmed_time ?? '')
        }
        setLoading(false)
      })
  }, [id])

  const handleSave = async () => {
    setSaving(true)
    const supabase = createClient()
    await supabase
      .from('bookings')
      .update({
        status,
        admin_notes: adminNotes || null,
        confirmed_date: confirmedDate || null,
        confirmed_time: confirmedTime || null,
      })
      .eq('id', id)
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  if (loading) return <div className="flex flex-1 items-center justify-center"><LoadingSpinner size="lg" className="text-accent-500" /></div>
  if (!booking) return <div className="flex flex-1 items-center justify-center text-muted-foreground">Booking not found.</div>

  return (
    <main className="flex-1 p-6 max-w-3xl space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/bookings" className="inline-flex items-center gap-1.5 text-sm text-accent-500 hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back
        </Link>
        <h1 className="text-xl font-bold text-foreground">Booking {booking.reference}</h1>
        <StatusBadge status={booking.status} />
      </div>

      {saved && <div className="rounded-lg bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-700">Changes saved.</div>}

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card space-y-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3">Patient</h2>
          <p className="font-semibold">{booking.profiles?.first_name} {booking.profiles?.last_name}</p>
          <p className="text-sm text-muted-foreground">{booking.profiles?.email}</p>
          <p className="text-sm text-muted-foreground">{booking.profiles?.phone}</p>
        </div>

        <div className="card space-y-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3">Appointment</h2>
          <p className="font-semibold">{booking.services?.name}</p>
          <p className="text-sm text-muted-foreground">Requested: {formatDate(booking.preferred_date)} at {formatTime(booking.preferred_time)}</p>
          <p className="text-sm text-muted-foreground">Location: {booking.location_type === 'clinic' ? 'Clinic' : 'Home Visit'}</p>
          {booking.primary_complaint && <p className="text-sm text-muted-foreground">Complaint: {booking.primary_complaint}</p>}
        </div>
      </div>

      <div className="card space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Admin Actions</h2>

        <div>
          <label className="label">Update Status</label>
          <select className="input" value={status} onChange={(e) => setStatus(e.target.value as BookingStatus)}>
            {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Confirmed Date</label>
            <input type="date" className="input" value={confirmedDate} onChange={(e) => setConfirmedDate(e.target.value)} />
          </div>
          <div>
            <label className="label">Confirmed Time</label>
            <input type="time" className="input" value={confirmedTime} onChange={(e) => setConfirmedTime(e.target.value)} />
          </div>
        </div>

        <div>
          <label className="label">Admin Notes (visible to patient)</label>
          <textarea rows={4} className="input resize-none" value={adminNotes} onChange={(e) => setAdminNotes(e.target.value)} placeholder="Notes for the patient about their appointment…" />
        </div>

        <button onClick={handleSave} disabled={saving} className="btn-primary gap-2">
          {saving ? <LoadingSpinner size="sm" /> : <><Save className="h-4 w-4" />Save Changes</>}
        </button>
      </div>
    </main>
  )
}
