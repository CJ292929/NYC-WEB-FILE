'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { CheckCircle } from 'lucide-react'
import { sampleBookingActivity, BookingActivity } from '@/data/sampleBookingActivity'

const VISIBLE_MS = 10_000
const ANIM_MS = 250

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
  const [visible, setVisible]  = useState(false)
  const queueRef  = useRef<BookingActivity[]>([])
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

  return (
    <>
      <style>{`
        .an-root {
          position: fixed;
          bottom: 24px;
          left: 24px;
          /* Below the chat bubble (z-90) and every dialog (z-100+), so modal
             backdrops cover it and it never blocks dialog controls. */
          z-index: 80;
          width: 242px;
        }
        .an-card {
          background: linear-gradient(135deg, #8A6A00 0%, #B8860B 100%);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 18px;
          box-shadow: 0 12px 30px rgba(138,106,0,0.30), 0 2px 6px rgba(138,106,0,0.18);
          padding: 13px 15px;
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: default;
          user-select: none;
          transition: transform 200ms ease, box-shadow 200ms ease;
        }
        .an-card:hover {
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 18px 36px rgba(138,106,0,0.38), 0 4px 10px rgba(138,106,0,0.22);
        }
        @media (max-width: 639px) {
          .an-root {
            bottom: 16px;
            left: 16px;
            width: min(85vw, 240px);
          }
          .an-card {
            padding: 11px 13px;
            gap: 10px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .an-root { transition: opacity ${ANIM_MS}ms ease !important; }
          .an-card, .an-card:hover {
            transition: none !important;
            transform: none !important;
          }
        }
      `}</style>

      <div
        className="an-root"
        aria-live="polite"
        aria-atomic="true"
        style={{
          pointerEvents: visible ? 'auto' : 'none',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(10px)',
          transition: `opacity ${ANIM_MS}ms ease, transform ${ANIM_MS}ms ease`,
        }}
      >
        <div className="an-card">

          {/* ✓ icon circle */}
          <div
            aria-hidden="true"
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.18)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <CheckCircle size={17} strokeWidth={2} />
          </div>

          {/* Name · status · time */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{
              margin: 0,
              fontSize: 15,
              fontWeight: 700,
              color: '#FFFFFF',
              lineHeight: 1.2,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}>
              {current.firstName} {current.lastInitial}.
            </p>
            <p style={{
              margin: '2px 0 0',
              fontSize: 12,
              fontWeight: 600,
              color: '#FFFFFF',
              lineHeight: 1.2,
            }}>
              Successfully Booked
            </p>
            <p style={{
              margin: '2px 0 0',
              fontSize: 11,
              color: 'rgba(255,255,255,0.75)',
              lineHeight: 1.2,
            }}>
              {current.timeAgo}
            </p>
          </div>

        </div>
      </div>
    </>
  )
}
