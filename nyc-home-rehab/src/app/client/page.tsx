import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Calendar, CheckCircle, Clock, XCircle } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import ClientHeader from '@/components/client/ClientHeader'
import AppointmentCard from '@/components/client/AppointmentCard'
import EmptyState from '@/components/shared/EmptyState'

export default async function ClientDashboardPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const { data: bookings } = await supabase
    .from('bookings')
    .select('*, services(name, slug, duration_minutes, icon)')
    .eq('client_id', user.id)
    .order('preferred_date', { ascending: false })

  const all = bookings ?? []
  const upcoming = all.filter((b) => ['pending', 'confirmed'].includes(b.status))
  const completed = all.filter((b) => b.status === 'completed').length
  const cancelled = all.filter((b) => b.status === 'cancelled').length

  const STATS = [
    { label: 'Upcoming', value: upcoming.length, icon: Clock, color: 'text-accent-500 bg-accent-50' },
    { label: 'Completed', value: completed, icon: CheckCircle, color: 'text-success bg-green-50' },
    { label: 'Cancelled', value: cancelled, icon: XCircle, color: 'text-red-500 bg-red-50' },
    { label: 'Total', value: all.length, icon: Calendar, color: 'text-primary-500 bg-primary-50' },
  ]

  return (
    <>
      <ClientHeader title="My Dashboard" />
      <main className="flex-1 p-6 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STATS.map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="card">
              <div className={`inline-flex rounded-lg p-2.5 mb-3 ${color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <p className="text-2xl font-extrabold text-foreground">{value}</p>
              <p className="text-sm text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>

        {/* Upcoming Appointments */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Upcoming Appointments</h2>
            <Link href="/client/appointments" className="text-sm text-accent-500 hover:underline">View all</Link>
          </div>
          {upcoming.length === 0 ? (
            <EmptyState
              icon={<Calendar className="h-8 w-8" />}
              title="No upcoming appointments"
              description="Book your first appointment to get started with your recovery journey."
              action={<Link href="/book" className="btn-primary">Book Now</Link>}
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {upcoming.slice(0, 6).map((booking) => (
                <AppointmentCard key={booking.id} booking={booking} />
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  )
}
