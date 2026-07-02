import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { getInitials } from '@/lib/utils'

export default async function AdminClientsPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') redirect('/client')

  const { data: clients } = await supabase
    .from('profiles')
    .select('*')
    .eq('role', 'client')
    .order('created_at', { ascending: false })

  return (
    <main className="flex-1 p-6 space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Clients ({clients?.length ?? 0})</h1>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left">
              <th className="pb-3 pr-4 font-semibold text-muted-foreground">Patient</th>
              <th className="pb-3 pr-4 font-semibold text-muted-foreground">Email</th>
              <th className="pb-3 pr-4 font-semibold text-muted-foreground">Phone</th>
              <th className="pb-3 pr-4 font-semibold text-muted-foreground">Joined</th>
              <th className="pb-3 font-semibold text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {(clients ?? []).map((client) => (
              <tr key={client.id} className="hover:bg-muted/50 transition-colors">
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-500 text-xs font-bold text-white">
                      {getInitials(client.first_name, client.last_name)}
                    </div>
                    <p className="font-medium">{client.first_name} {client.last_name}</p>
                  </div>
                </td>
                <td className="py-3 pr-4 text-muted-foreground">{client.email}</td>
                <td className="py-3 pr-4 text-muted-foreground">{client.phone ?? '—'}</td>
                <td className="py-3 pr-4 text-muted-foreground">{new Date(client.created_at).toLocaleDateString()}</td>
                <td className="py-3">
                  <Link href={`/admin/clients/${client.id}`} className="text-xs font-semibold text-accent-500 hover:underline">
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {(!clients || clients.length === 0) && (
          <p className="py-8 text-center text-sm text-muted-foreground">No clients yet.</p>
        )}
      </div>
    </main>
  )
}
