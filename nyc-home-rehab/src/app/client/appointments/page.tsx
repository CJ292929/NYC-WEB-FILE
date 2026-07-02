import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Calendar } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import ClientHeader from '@/components/client/ClientHeader'
import AppointmentCard from '@/components/client/AppointmentCard'
import EmptyState from '@/components/shared/EmptyState'

export default async function AppointmentsPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const { data: bookings } = await supabase
    .from('bookings')
    .select('*, services(name, slug, duration_minutes, icon)')
    .eq('client_id', user.id)
    .order('preferred_date', { ascending: false })

  const all = bookings ?? []

  return (
    <>
      <ClientHeader title="My Appointments" />
      <main className="flex-1 p-6">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">{all.length} total appointment{all.length !== 1 ? 's' : ''}</p>
          <Link href="/book" className="btn-primary py-2 px-4 text-xs">Book New</Link>
        </div>

        {all.length === 0 ? (
          <EmptyState
            icon={<Calendar className="h-8 w-8" />}
            title="No appointments yet"
            description="Book your first appointment to get started."
            action={<Link href="/book" className="btn-primary">Book Now</Link>}
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {all.map((booking) => (
              <AppointmentCard key={booking.id} booking={booking} />
            ))}
          </div>
        )}
      </main>
    </>
  )
}
