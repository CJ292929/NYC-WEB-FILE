import { cn } from '@/lib/utils'

interface StatsCardProps {
  label: string
  value: number | string
  icon: React.ElementType
  color?: string
  trend?: string
}

export default function StatsCard({ label, value, icon: Icon, color = 'text-accent-500 bg-accent-50', trend }: StatsCardProps) {
  return (
    <div className="card">
      <div className={cn('inline-flex rounded-lg p-2.5 mb-3', color)}>
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-2xl font-extrabold text-foreground">{value}</p>
      <p className="text-sm text-muted-foreground">{label}</p>
      {trend && <p className="mt-1 text-xs text-success">{trend}</p>}
    </div>
  )
}
