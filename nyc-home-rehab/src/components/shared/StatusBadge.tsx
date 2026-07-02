import { cn } from '@/lib/utils'
import type { BookingStatus } from '@/types'

const STATUS_CONFIG: Record<BookingStatus, { label: string; classes: string }> = {
  pending: { label: 'Pending', classes: 'bg-yellow-100 text-yellow-800' },
  confirmed: { label: 'Confirmed', classes: 'bg-blue-100 text-blue-800' },
  completed: { label: 'Completed', classes: 'bg-green-100 text-green-800' },
  cancelled: { label: 'Cancelled', classes: 'bg-red-100 text-red-800' },
  rescheduled: { label: 'Rescheduled', classes: 'bg-purple-100 text-purple-800' },
}

interface StatusBadgeProps {
  status: BookingStatus
  className?: string
}

export default function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status] ?? { label: status, classes: 'bg-gray-100 text-gray-800' }
  return (
    <span className={cn('badge', config.classes, className)}>
      {config.label}
    </span>
  )
}
