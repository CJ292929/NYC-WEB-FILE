import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

const STEPS = [
  { num: 1, label: 'Service' },
  { num: 2, label: 'Personal Info' },
  { num: 3, label: 'Insurance' },
  { num: 4, label: 'Schedule' },
  { num: 5, label: 'Review' },
]

interface BookingProgressProps {
  currentStep: number
}

export default function BookingProgress({ currentStep }: BookingProgressProps) {
  return (
    <div className="bg-white border-b border-border py-4">
      <div className="container-max">
        <ol className="flex items-center">
          {STEPS.map((step, idx) => {
            const isDone = step.num < currentStep
            const isActive = step.num === currentStep

            return (
              <li key={step.num} className="flex flex-1 items-center">
                <div className="flex flex-col items-center gap-1">
                  <div className={cn(
                    'flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-colors',
                    isDone ? 'bg-success text-white' : isActive ? 'bg-accent-500 text-white' : 'bg-muted text-muted-foreground'
                  )}>
                    {isDone ? <Check className="h-4 w-4" /> : step.num}
                  </div>
                  <span className={cn(
                    'hidden text-xs font-medium sm:block',
                    isActive ? 'text-accent-500' : isDone ? 'text-success' : 'text-muted-foreground'
                  )}>
                    {step.label}
                  </span>
                </div>
                {idx < STEPS.length - 1 && (
                  <div className={cn(
                    'h-0.5 flex-1 mx-2 transition-colors',
                    step.num < currentStep ? 'bg-success' : 'bg-border'
                  )} />
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}
