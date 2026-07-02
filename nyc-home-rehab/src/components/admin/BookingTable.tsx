import Link from 'next/link'
import StatusBadge from '@/components/shared/StatusBadge'
import type { Booking } from '@/types'
import { formatDate, formatTime } from '@/lib/utils'

interface BookingTableProps {
  bookings: Booking[]
}

export default function BookingTable({ bookings }: BookingTableProps) {
  if (bookings.length === 0) {
    return <p className="text-sm text-muted-foreground py-8 text-center">No bookings found.</p>
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left">
            <th className="pb-3 pr-4 font-semibold text-muted-foreground">Reference</th>
            <th className="pb-3 pr-4 font-semibold text-muted-foreground">Patient</th>
            <th className="pb-3 pr-4 font-semibold text-muted-foreground">Service</th>
            <th className="pb-3 pr-4 font-semibold text-muted-foreground">Date / Time</th>
            <th className="pb-3 pr-4 font-semibold text-muted-foreground">Status</th>
            <th className="pb-3 font-semibold text-muted-foreground">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {bookings.map((b) => (
            <tr key={b.id} className="hover:bg-muted/50 transition-colors">
              <td className="py-3 pr-4 font-mono text-xs text-muted-foreground">{b.reference}</td>
              <td className="py-3 pr-4">
                <p className="font-medium text-foreground">
                  {b.profiles?.first_name} {b.profiles?.last_name}
                </p>
                <p className="text-xs text-muted-foreground">{b.profiles?.email}</p>
              </td>
              <td className="py-3 pr-4 text-foreground">{b.services?.name ?? '—'}</td>
              <td className="py-3 pr-4">
                <p>{formatDate(b.preferred_date)}</p>
                <p className="text-xs text-muted-foreground">{formatTime(b.preferred_time)}</p>
              </td>
              <td className="py-3 pr-4">
                <StatusBadge status={b.status} />
              </td>
              <td className="py-3">
                <Link href={`/admin/bookings/${b.id}`} className="text-xs font-semibold text-accent-500 hover:underline">
                  Manage
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
