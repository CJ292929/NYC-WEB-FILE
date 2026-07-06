'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { Calendar } from 'lucide-react'
import { sampleBookingActivity, BookingActivity } from '@/data/sampleBookingActivity'

const VISIBLE_MS = 10_000
const ANIM_MS = 250

const SERVICE_SHORT: Record<string, string> = {
  'Home Physical Therapy Evaluation': 'Booked Evaluation',
  'Orthopedic Physical Therapy':      'Booked Home PT',
  'Neurological Rehabilitation':       'Booked Rehab',
  'Balance Therapy':                   'Booked Therapy',
  'Fall Prevention Therapy':           'Booked Therapy',
  'Post Surgical Rehabilitation':      'Booked Rehab',
  'Stroke Rehabilitation':             'Booked Rehab',
  'Vestibular Therapy':                'Booked Therapy',
  'Geriatric Physical Therapy':        'Booked Home PT',
  'Home Safety Assessment':            'Booked Assessment',
  'Mobility Training':                 'Booked Training',
  'Strength & Conditioning Therapy':   'Booked Therapy',
  'Pain Management Therapy':           'Booked Therapy',
  'Joint Replacement Rehabilitation':  'Booked Rehab',
  'Sports Injury Rehabilitation':      'Booked Rehab',
  'Manual Therapy':                    'Booked Therapy',
  'Functional Movement Therapy':       'Booked Therapy',
  'Home Exercise Program Review':      'Booked Review',
}

function shortService(s: string): string {
  return SERVICE_SHORT[s] ?? 'Booked Visit'
}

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
          z-index: 9000;
          width: 264px;
        }
        .an-card {
          background: linear-gradient(135deg, #0B1F4D 0%, #123A7A 100%);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 18px;
          box-shadow: 0 12px 30px rgba(11,31,77,0.28), 0 2px 6px rgba(11,31,77,0.18);
          padding: 12px 14px;
          display: flex;
          align-items: center;
          gap: 12px;
          position: relative;
          cursor: default;
          user-select: none;
          transition: transform 200ms ease, box-shadow 200ms ease;
        }
        .an-card:hover {
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 18px 36px rgba(11,31,77,0.36), 0 4px 10px rgba(11,31,77,0.22);
        }
        @media (max-width: 639px) {
          .an-root {
            bottom: 16px;
            left: 16px;
            width: min(90vw, 260px);
          }
          .an-card {
            padding: 10px 12px;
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

          {/* RECENT pill — top right */}
          <div style={{
            position: 'absolute',
            top: 10,
            right: 12,
            background: 'rgba(34,197,94,0.18)',
            borderRadius: 999,
            padding: '2px 7px',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}>
            <span style={{
              width: 5,
              height: 5,
              borderRadius: '50%',
              background: '#22C55E',
              display: 'inline-block',
              flexShrink: 0,
            }} />
            <span style={{
              fontSize: 9,
              fontWeight: 700,
              color: '#86EFAC',
              letterSpacing: '0.07em',
              textTransform: 'uppercase',
            }}>
              Recent
            </span>
          </div>

          {/* Icon circle */}
          <div
            aria-hidden="true"
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.12)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Calendar size={16} strokeWidth={2} />
          </div>

          {/* Text block */}
          <div style={{ flex: 1, minWidth: 0, paddingRight: 32 }}>
            <p style={{
              margin: 0,
              fontSize: 14,
              fontWeight: 700,
              color: '#FFFFFF',
              lineHeight: 1.25,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}>
              {current.firstName} {current.lastInitial}.
            </p>
            <p style={{
              margin: '2px 0 0',
              fontSize: 12,
              fontWeight: 500,
              color: 'rgba(255,255,255,0.88)',
              lineHeight: 1.3,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}>
              {shortService(current.service)}
            </p>
            <p style={{
              margin: '2px 0 0',
              fontSize: 11,
              color: 'rgba(255,255,255,0.65)',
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
