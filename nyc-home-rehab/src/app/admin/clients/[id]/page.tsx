import { redirect, notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import BookingTable from '@/components/admin/BookingTable'

export default async function AdminClientDetailPage({ params }: { params: { id: string } }) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const { data: adminProfile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (adminProfile?.role !== 'admin') redirect('/client')

  const { data: client } = await supabase.from('profiles').select('*').eq('id', params.id).single()
  if (!client) notFound()

  const { data: bookings } = await supabase
    .from('bookings')
    .select('*, profiles(first_name, last_name, email), services(name)')
    .eq('client_id', params.id)
    .order('created_at', { ascending: false })

  return (
    <main className="flex-1 p-6 space-y-6">
      <Link href="/admin/clients" className="inline-flex items-center gap-1.5 text-sm text-accent-500 hover:underline">
        <ArrowLeft className="h-4 w-4" /> Back to Clients
      </Link>

      <div className="card">
        <h2 className="text-lg font-bold text-foreground mb-4">{client.first_name} {client.last_name}</h2>
        <div className="grid gap-2 text-sm sm:grid-cols-2">
          <p><span className="font-medium">Email:</span> {client.email}</p>
          <p><span className="font-medium">Phone:</span> {client.phone ?? '—'}</p>
          <p><span className="font-medium">DOB:</span> {client.date_of_birth ?? '—'}</p>
          <p><span className="font-medium">Address:</span> {[client.address, client.city, client.state, client.zip_code].filter(Boolean).join(', ') || '—'}</p>
          {client.emergency_contact_name && (
            <p><span className="font-medium">Emergency contact:</span> {client.emergency_contact_name} ({client.emergency_contact_relationship}) — {client.emergency_contact_phone}</p>
          )}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold text-foreground mb-4">Appointment History</h2>
        <div className="card">
          <BookingTable bookings={bookings ?? []} />
        </div>
      </div>
    </main>
  )
}
