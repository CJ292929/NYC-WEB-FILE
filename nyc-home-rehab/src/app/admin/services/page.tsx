import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export default async function AdminServicesPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') redirect('/client')

  const { data: services } = await supabase
    .from('services')
    .select('*')
    .order('display_order')

  return (
    <main className="flex-1 p-6 space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Services</h1>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left">
              <th className="pb-3 pr-4 font-semibold text-muted-foreground">#</th>
              <th className="pb-3 pr-4 font-semibold text-muted-foreground">Service</th>
              <th className="pb-3 pr-4 font-semibold text-muted-foreground">Duration</th>
              <th className="pb-3 pr-4 font-semibold text-muted-foreground">Insurance</th>
              <th className="pb-3 font-semibold text-muted-foreground">Active</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {(services ?? []).map((svc) => (
              <tr key={svc.id} className="hover:bg-muted/50">
                <td className="py-3 pr-4 text-muted-foreground">{svc.display_order}</td>
                <td className="py-3 pr-4">
                  <p className="font-medium text-foreground">{svc.name}</p>
                  {svc.short_description && <p className="text-xs text-muted-foreground">{svc.short_description}</p>}
                </td>
                <td className="py-3 pr-4 text-muted-foreground">{svc.duration_minutes} min</td>
                <td className="py-3 pr-4">
                  <span className={`badge ${svc.is_insurance_covered ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                    {svc.is_insurance_covered ? 'Yes' : 'Private'}
                  </span>
                </td>
                <td className="py-3">
                  <span className={`badge ${svc.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {svc.is_active ? 'Active' : 'Inactive'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}
