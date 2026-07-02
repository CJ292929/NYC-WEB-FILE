import { redirect } from 'next/navigation'
import { Calendar, Users, Clock, CheckCircle, AlertCircle, XCircle } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import StatsCard from '@/components/admin/StatsCard'
import BookingTable from '@/components/admin/BookingTable'

export default async function AdminDashboardPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') redirect('/client')

  const today = new Date().toISOString().split('T')[0]

  const [
    { count: totalBookings },
    { count: pendingBookings },
    { count: confirmedBookings },
    { count: completedBookings },
    { count: cancelledBookings },
    { count: totalClients },
    { count: todaysCount },
    { data: recentBookings },
  ] = await Promise.all([
    supabase.from('bookings').select('*', { count: 'exact', head: true }),
    supabase.from('bookings').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('bookings').select('*', { count: 'exact', head: true }).eq('status', 'confirmed'),
    supabase.from('bookings').select('*', { count: 'exact', head: true }).eq('status', 'completed'),
    supabase.from('bookings').select('*', { count: 'exact', head: true }).eq('status', 'cancelled'),
    supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'client'),
    supabase.from('bookings').select('*', { count: 'exact', head: true }).eq('preferred_date', today),
    supabase.from('bookings').select('*, profiles(first_name, last_name, email), services(name)').order('created_at', { ascending: false }).limit(10),
  ])

  const STATS = [
    { label: 'Total Bookings', value: totalBookings ?? 0, icon: Calendar, color: 'text-accent-500 bg-accent-50' },
    { label: 'Pending Review', value: pendingBookings ?? 0, icon: AlertCircle, color: 'text-yellow-600 bg-yellow-50' },
    { label: 'Confirmed', value: confirmedBookings ?? 0, icon: CheckCircle, color: 'text-blue-600 bg-blue-50' },
    { label: 'Completed', value: completedBookings ?? 0, icon: CheckCircle, color: 'text-green-600 bg-green-50' },
    { label: 'Cancelled', value: cancelledBookings ?? 0, icon: XCircle, color: 'text-red-600 bg-red-50' },
    { label: 'Total Clients', value: totalClients ?? 0, icon: Users, color: 'text-purple-600 bg-purple-50' },
    { label: "Today's Appointments", value: todaysCount ?? 0, icon: Clock, color: 'text-primary-500 bg-primary-50' },
  ]

  return (
    <main className="flex-1 p-6 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">NYC Home Rehab Physical Therapy</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 xl:grid-cols-7">
        {STATS.map((stat) => <StatsCard key={stat.label} {...stat} />)}
      </div>

      <div>
        <h2 className="text-lg font-bold text-foreground mb-4">Recent Bookings</h2>
        <div className="card">
          <BookingTable bookings={recentBookings ?? []} />
        </div>
      </div>
    </main>
  )
}
