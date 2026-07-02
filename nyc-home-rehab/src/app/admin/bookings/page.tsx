import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import BookingTable from '@/components/admin/BookingTable'
import type { BookingStatus } from '@/types'

const STATUS_FILTERS: { label: string; value: BookingStatus | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Pending', value: 'pending' },
  { label: 'Confirmed', value: 'confirmed' },
  { label: 'Completed', value: 'completed' },
  { label: 'Cancelled', value: 'cancelled' },
]

export default async function AdminBookingsPage({
  searchParams,
}: {
  searchParams: { status?: string }
}) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') redirect('/client')

  const statusParam = searchParams.status
  const status = statusParam && statusParam !== 'all' ? (statusParam as BookingStatus) : undefined

  let query = supabase
    .from('bookings')
    .select('*, profiles(first_name, last_name, email), services(name)')
    .order('created_at', { ascending: false })

  if (status) {
    query = query.eq('status', status)
  }

  const { data: bookings } = await query

  return (
    <main className="flex-1 p-6 space-y-6">
      <h1 className="text-2xl font-bold text-foreground">All Bookings</h1>

      {/* Status filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {STATUS_FILTERS.map(({ label, value }) => (
          <a
            key={value}
            href={value === 'all' ? '/admin/bookings' : `/admin/bookings?status=${value}`}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              (searchParams.status ?? 'all') === value
                ? 'bg-accent-500 text-white'
                : 'bg-muted text-muted-foreground hover:bg-border'
            }`}
          >
            {label}
          </a>
        ))}
      </div>

      <div className="card">
        <BookingTable bookings={bookings ?? []} />
      </div>
    </main>
  )
}
