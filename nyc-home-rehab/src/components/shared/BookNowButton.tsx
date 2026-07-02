'use client'

import Link from 'next/link'
import { cn } from '@/lib/utils'

interface BookNowButtonProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'primary' | 'outline'
  children?: React.ReactNode
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
}

export default function BookNowButton({
  className,
  size = 'md',
  variant = 'primary',
  children = 'Book Now',
}: BookNowButtonProps) {
  return (
    <Link
      href="/book"
      className={cn(
        'inline-flex items-center justify-center rounded-lg font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
        variant === 'primary' &&
          'bg-accent-500 text-white hover:bg-accent-600 focus-visible:ring-accent-500',
        variant === 'outline' &&
          'border-2 border-accent-500 text-accent-500 hover:bg-accent-500 hover:text-white focus-visible:ring-accent-500',
        sizes[size],
        className
      )}
    >
      {children}
    </Link>
  )
}
