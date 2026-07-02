import Link from 'next/link'
import { Calendar, MapPin, Clock } from 'lucide-react'
import StatusBadge from '@/components/shared/StatusBadge'
import type { Booking } from '@/types'
import { formatDate, formatTime } from '@/lib/utils'

interface AppointmentCardProps {
  booking: Booking
}

export default function AppointmentCard({ booking }: AppointmentCardProps) {
  return (
    <div className="card hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div>
          <p className="font-semibold text-foreground">{booking.services?.name ?? 'Physical Therapy'}</p>
          <p className="text-xs text-muted-foreground font-mono">{booking.reference}</p>
        </div>
        <StatusBadge status={booking.status} />
      </div>
      <div className="space-y-1.5 mb-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-3.5 w-3.5" />
          {formatDate(booking.preferred_date)}
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="h-3.5 w-3.5" />
          {formatTime(booking.preferred_time)}
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" />
          {booking.location_type === 'clinic' ? 'At a Clinic' : 'Home Visit'}
        </div>
      </div>
      <Link
        href={`/client/appointments/${booking.id}`}
        className="text-xs font-semibold text-accent-500 hover:underline"
      >
        View Details →
      </Link>
    </div>
  )
}
