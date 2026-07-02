'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { LayoutDashboard, Calendar, User, LogOut, Phone } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { href: '/client', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/client/appointments', icon: Calendar, label: 'Appointments' },
  { href: '/client/profile', icon: User, label: 'My Profile' },
]

export default function ClientSidebar() {
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/auth/login')
    router.refresh()
  }

  return (
    <aside className="flex w-64 shrink-0 flex-col bg-primary-900 text-white">
      {/* Logo */}
      <div className="border-b border-white/10 px-6 py-5">
        <Link href="/" className="block">
          <p className="text-sm font-extrabold">NYC HOME REHAB</p>
          <p className="text-xs text-accent-300">PHYSICAL THERAPY</p>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-6 px-3 space-y-1">
        {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
          const isActive = pathname === href || (href !== '/client' && pathname.startsWith(href))
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                isActive ? 'bg-accent-500 text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          )
        })}

        <Link
          href="/book"
          className="flex items-center gap-3 rounded-lg bg-accent-500/20 px-3 py-2.5 text-sm font-semibold text-accent-300 hover:bg-accent-500/30 transition-colors mt-4"
        >
          <Calendar className="h-4 w-4" />
          Book New Appointment
        </Link>
      </nav>

      {/* Bottom */}
      <div className="border-t border-white/10 p-4 space-y-2">
        <a href="tel:+13479970221" className="flex items-center gap-2 text-xs text-white/50 hover:text-white/80 transition-colors">
          <Phone className="h-3.5 w-3.5" />
          347-997-0221
        </a>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </aside>
  )
}
