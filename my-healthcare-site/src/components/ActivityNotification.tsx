'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { sampleBookingActivity, BookingActivity } from '@/data/sampleBookingActivity'

const VISIBLE_MS = 10_000
const ANIM_MS = 300

function shuffled<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function ActivityNotification() {
  const [current, setCurrent] = useState<BookingActivity | null>(null)
  const [visible, setVisible] = useState(false)
  const queueRef = useRef<BookingActivity[]>([])
  const lastIdRef = useRef<number | null>(null)
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([])

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []
  }

  const addTimer = (fn: () => void, ms: number) => {
    const id = setTimeout(fn, ms)
    timersRef.current.push(id)
  }

  const nextItem = useCallback((): BookingActivity => {
    if (queueRef.current.length === 0) {
      let pool = shuffled(sampleBookingActivity)
      if (pool[0].id === lastIdRef.current && pool.length > 1) {
        pool = [...pool.slice(1), pool[0]]
      }
      queueRef.current = pool
    }
    return queueRef.current.shift()!
  }, [])

  const showNext = useCallback(() => {
    let item = nextItem()
    if (item.id === lastIdRef.current) {
      const swap = nextItem()
      queueRef.current.unshift(item)
      item = swap
    }
    lastIdRef.current = item.id
    setCurrent(item)
    setVisible(true)

    addTimer(() => {
      setVisible(false)
      addTimer(showNext, ANIM_MS)
    }, VISIBLE_MS)
  }, [nextItem])

  useEffect(() => {
    const init = setTimeout(showNext, 1_500)
    return () => {
      clearTimeout(init)
      clearTimers()
    }
  }, [showNext])

  if (!current) return null

  const initials = `${current.firstName[0]}${current.lastInitial}`

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="activity-notification"
      style={{
        position: 'fixed',
        bottom: 24,
        left: 24,
        width: 272,
        zIndex: 9000,
        pointerEvents: visible ? 'auto' : 'none',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(10px)',
        transition: `opacity ${ANIM_MS}ms ease, transform ${ANIM_MS}ms ease`,
      }}
    >
      <style>{`
        @media (max-width: 639px) {
          .activity-notification {
            bottom: 16px !important;
            left: 16px !important;
            width: min(90vw, 280px) !important;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .activity-notification {
            transition: opacity ${ANIM_MS}ms ease !important;
            transform: none !important;
          }
        }
      `}</style>

      <div
        style={{
          background: '#fff',
          borderRadius: '10px',
          boxShadow: '0 3px 16px rgba(10,31,68,0.11), 0 1px 3px rgba(10,31,68,0.06)',
          padding: '10px 12px',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '10px',
          border: '1px solid rgba(10,31,68,0.07)',
        }}
      >
        {/* Avatar */}
        <div
          aria-hidden="true"
          style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: '#0F3D91',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 13,
            fontWeight: 700,
            flexShrink: 0,
            letterSpacing: '0.02em',
          }}
        >
          {initials}
        </div>

        {/* Content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              marginBottom: 2,
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: '#22C55E',
                flexShrink: 0,
                display: 'inline-block',
              }}
            />
            <span
              style={{
                fontSize: 10,
                fontWeight: 600,
                color: '#16A34A',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              Recently Booked
            </span>
          </div>

          {/* Name + borough */}
          <p
            style={{
              margin: 0,
              fontSize: 14,
              fontWeight: 600,
              color: '#0A1F44',
              lineHeight: 1.3,
            }}
          >
            {current.firstName} {current.lastInitial}.
            <span
              style={{
                fontWeight: 400,
                fontSize: 12,
                color: '#6B7280',
                marginLeft: 4,
              }}
            >
              · {current.borough}
            </span>
          </p>

          {/* Service */}
          <p
            style={{
              margin: '2px 0 3px',
              fontSize: 12,
              color: '#374151',
              lineHeight: 1.4,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            Booked{' '}
            <span style={{ fontWeight: 600, color: '#0A1F44' }}>
              {current.service}
            </span>
          </p>

          {/* Time */}
          <p
            style={{
              margin: 0,
              fontSize: 11,
              color: '#9CA3AF',
            }}
          >
            {current.timeAgo}
          </p>
        </div>
      </div>
    </div>
  )
}
