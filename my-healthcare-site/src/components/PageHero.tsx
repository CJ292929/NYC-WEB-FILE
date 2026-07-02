'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

const DOT_PATTERN = `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`

export interface PageHeroProps {
  /** Short eyebrow label, e.g. "ABOUT US" */
  badge: string
  /** Main heading — accepts a string or JSX (for colored spans / line breaks) */
  heading: ReactNode
  /** Supporting paragraph. Omit when the page has no subtitle. */
  description?: ReactNode
  /** Optional CTA buttons rendered below the description. */
  cta?: ReactNode
  /** If provided, renders a real photo background + dark overlay.
   *  If omitted, uses solid brand navy + subtle dot pattern. */
  image?: string
  /** CSS background-position for the image. Defaults to "center 30%". */
  imagePosition?: string
}

/**
 * Reusable hero for every internal page.
 *
 * Height:  400px mobile → 460px tablet → 520px desktop (min-height)
 * Content: centered, max-width 900px, consistent spacing at every breakpoint
 * Motion:  single fade-up (duration 0.6 s, matches site-wide convention)
 */
export default function PageHero({
  badge,
  heading,
  description,
  cta,
  image,
  imagePosition = 'center 30%',
}: PageHeroProps) {
  return (
    <section
      className={[
        'relative text-white flex items-center',
        'min-h-[400px] md:min-h-[460px] lg:min-h-[520px]',
        image ? '' : 'bg-primary-600',
      ].join(' ')}
    >
      {/* ── Background — overflow-hidden lives here so heading ink can bleed out ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
        {image ? (
          <>
            <Image
              src={image}
              alt=""
              fill
              className="object-cover"
              style={{ objectPosition: imagePosition }}
              priority
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(rgba(9,24,48,.58), rgba(9,24,48,.58))' }}
            />
          </>
        ) : (
          <div
            className="absolute inset-0 opacity-10"
            style={{ backgroundImage: DOT_PATTERN }}
          />
        )}
      </div>

      {/* ── Content ──────────────────────────────────────────────── */}
      <div className="max-w-[900px] mx-auto relative z-10 text-center w-full px-4 py-8 md:py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center"
        >
          {/* Badge — 20px gap below */}
          <div
            className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 font-semibold text-accent-300 mb-5"
            style={{ fontSize: '13px' }}
          >
            <span className="w-1.5 h-1.5 bg-accent-300 rounded-full" aria-hidden />
            {badge}
          </div>

          {/* Heading — clamp scales from 32 px (320 px screen) to 56 px (1280 px+) */}
          <h1
            className="font-bold mb-6"
            style={{
              fontSize: 'clamp(32px, 4vw, 56px)',
              lineHeight: 1.18,
              color: '#FFFFFF',
              textShadow: image ? '0 2px 10px rgba(0,0,0,.3)' : 'none',
            }}
          >
            {heading}
          </h1>

          {/* Description — 36px gap below only when a CTA follows */}
          {description && (
            <p
              className={cta ? 'mb-9' : ''}
              style={{
                fontSize: 'clamp(16px, 2vw, 22px)',
                lineHeight: 1.45,
                color: 'rgba(255,255,255,0.85)',
                maxWidth: '700px',
                textAlign: 'center',
              }}
            >
              {description}
            </p>
          )}

          {/* CTA slot */}
          {cta}
        </motion.div>
      </div>
    </section>
  )
}
