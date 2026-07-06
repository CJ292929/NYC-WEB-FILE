'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { Calendar } from 'lucide-react'
import { sampleBookingActivity, BookingActivity } from '@/data/sampleBookingActivity'

const VISIBLE_MS = 10_000
const ANIM_MS = 250

// Map verbose service names → single compact booking label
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

function shortService(service: string): string {
  return SERVICE_SHORT[service] ?? 'Booked Visit'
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
  const [visible, setVisible]   = useState(false)
  const queueRef   = useRef<BookingActivity[]>([])
  const lastIdRef  = useRef<number | null>(null)
  const timersRef  = useRef<ReturnType<typeof setTimeout>[]>([])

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
          width: 262px;
        }
        .an-card {
          background: #fff;
          border: 1px solid #E5E7EB;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(10,31,68,0.10), 0 1px 4px rgba(10,31,68,0.06);
          padding: 11px 13px;
          display: flex;
          align-items: center;
          gap: 11px;
          position: relative;
          cursor: default;
          user-select: none;
          transition: transform 200ms ease, box-shadow 200ms ease;
        }
        .an-card:hover {
          transform: scale(1.02);
          box-shadow: 0 6px 24px rgba(10,31,68,0.14), 0 2px 6px rgba(10,31,68,0.08);
        }
        @media (max-width: 639px) {
          .an-root {
            bottom: 16px;
            left: 16px;
            width: min(88vw, 240px);
          }
          .an-card {
            padding: 9px 11px;
            gap: 9px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .an-root {
            transition: opacity ${ANIM_MS}ms ease !important;
            transform: none !important;
          }
          .an-card,
          .an-card:hover {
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

          {/* ● Live badge — top right */}
          <div style={{
            position: 'absolute',
            top: 8,
            right: 11,
            display: 'flex',
            alignItems: 'center',
            gap: 3,
          }}>
            <span style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: '#22C55E',
              display: 'inline-block',
              flexShrink: 0,
            }} />
            <span style={{
              fontSize: 10,
              fontWeight: 600,
              color: '#16A34A',
              letterSpacing: '0.04em',
            }}>
              Live
            </span>
          </div>

          {/* Navy calendar icon */}
          <div
            aria-hidden="true"
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: '#0F3D91',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Calendar size={15} strokeWidth={2.2} />
          </div>

          {/* Text — name / booking / time */}
          <div style={{ flex: 1, minWidth: 0, paddingRight: 28 }}>
            <p style={{
              margin: 0,
              fontSize: 14,
              fontWeight: 600,
              color: '#0A1F44',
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
              color: '#374151',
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
              color: '#9CA3AF',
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
