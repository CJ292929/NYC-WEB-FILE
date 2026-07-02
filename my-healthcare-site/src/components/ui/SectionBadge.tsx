interface SectionBadgeProps {
  label: string
  className?: string
}

export function SectionBadge({ label, className = '' }: SectionBadgeProps) {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-accent-500 flex-shrink-0" aria-hidden />
      <span
        className="text-accent-500 font-bold uppercase"
        style={{ fontSize: '11px', letterSpacing: '0.2em' }}
      >
        {label}
      </span>
    </div>
  )
}

export function SectionBadgeDark({ label, className = '' }: SectionBadgeProps) {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-accent-400 flex-shrink-0" aria-hidden />
      <span
        className="text-accent-400 font-bold uppercase"
        style={{ fontSize: '11px', letterSpacing: '0.2em' }}
      >
        {label}
      </span>
    </div>
  )
}
