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
      // avoid same item at wrap boundary
      if (pool[0].id === lastIdRef.current && pool.length > 1) {
        pool = [...pool.slice(1), pool[0]]
      }
      queueRef.current = pool
    }
    return queueRef.current.shift()!
  }, [])

  const showNext = useCallback(() => {
    let item = nextItem()
    // never consecutive duplicate
    if (item.id === lastIdRef.current) {
      const swap = nextItem()
      queueRef.current.unshift(item)
      item = swap
    }
    lastIdRef.current = item.id
    setCurrent(item)
    setVisible(true)

    // hide after VISIBLE_MS
    addTimer(() => {
      setVisible(false)
      // after exit animation, show next immediately
      addTimer(showNext, ANIM_MS)
    }, VISIBLE_MS)
  }, [nextItem])

  useEffect(() => {
    // small initial delay so it doesn't flash on first paint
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
      style={{
        position: 'fixed',
        bottom: 'var(--notif-bottom, 24px)',
        left: 'var(--notif-left, 24px)',
        width: 'var(--notif-width, 320px)',
        zIndex: 9000,
        pointerEvents: visible ? 'auto' : 'none',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(10px)',
        transition: `opacity ${ANIM_MS}ms ease, transform ${ANIM_MS}ms ease`,
      }}
      className="activity-notification"
    >
      <style>{`
        @media (max-width: 639px) {
          .activity-notification {
            --notif-bottom: 16px !important;
            --notif-left: 16px !important;
            --notif-width: 90vw !important;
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
          borderRadius: '12px',
          boxShadow: '0 4px 24px rgba(10,31,68,0.13), 0 1px 4px rgba(10,31,68,0.07)',
          padding: '14px 16px',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '12px',
          border: '1px solid rgba(10,31,68,0.07)',
        }}
      >
        {/* Avatar */}
        <div
          aria-hidden="true"
          style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            background: current.avatarColor || '#0A1F44',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 15,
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
              gap: 5,
              marginBottom: 4,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: '#22C55E',
                flexShrink: 0,
                display: 'inline-block',
              }}
            />
            <span
              style={{
                fontSize: 11,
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
              fontWeight: 700,
              color: '#0A1F44',
              lineHeight: 1.3,
            }}
          >
            {current.firstName} {current.lastInitial}.
            <span
              style={{
                fontWeight: 400,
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
              margin: '3px 0 4px',
              fontSize: 13,
              color: '#374151',
              lineHeight: 1.4,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            Booked a{' '}
            <span style={{ fontWeight: 600, color: '#0A1F44' }}>
              {current.service}
            </span>
          </p>

          {/* Time */}
          <p
            style={{
              margin: 0,
              fontSize: 12,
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
