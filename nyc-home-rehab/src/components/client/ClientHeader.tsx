'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Calendar } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { getInitials } from '@/lib/utils'

export default function ClientHeader({ title }: { title: string }) {
  const [initials, setInitials] = useState('PT')

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      if (!user) return
      const { data } = await supabase.from('profiles').select('first_name, last_name').eq('id', user.id).single()
      if (data?.first_name && data?.last_name) {
        setInitials(getInitials(data.first_name, data.last_name))
      }
    })
  }, [])

  return (
    <header className="border-b border-border bg-white px-6 py-4 flex items-center justify-between">
      <h1 className="text-xl font-bold text-foreground">{title}</h1>
      <div className="flex items-center gap-4">
        <Link href="/book" className="btn-primary py-2 px-4 text-xs gap-1.5">
          <Calendar className="h-3.5 w-3.5" />
          Book Appointment
        </Link>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-500 text-sm font-bold text-white">
          {initials}
        </div>
      </div>
    </header>
  )
}
