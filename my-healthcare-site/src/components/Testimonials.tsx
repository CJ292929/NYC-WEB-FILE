'use client'

import { useState, useMemo, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Star,
  Search,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  X,
  Check,
  Clock,
  MessageSquare,
  Filter,
} from 'lucide-react'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { THERAPISTS, ACTIVE_THERAPISTS } from '@/data/therapists'
import { providerLabel, resolveReviewProvider, reviewProviderDisplay } from '@/lib/providerNames'
import type { ReviewSource } from '@/types/review'

// ─── Types ──────────────────────────────────────────────────────────────────

interface ParsedReview {
  id: string
  provider: string
  comment: string
  name: string
  date: string
  verified: boolean
  pending: boolean
  rating: number
  source?: ReviewSource
}

type SortOption = 'relevant' | 'newest' | 'oldest' | 'highest' | 'lowest'

// ─── Constants ───────────────────────────────────────────────────────────────

const REVIEWS_PER_PAGE = 10

const SORTED_THERAPISTS = [...THERAPISTS].sort((a, b) => a.displayOrder - b.displayOrder)

const LEAVE_REVIEW_PROVIDERS = SORTED_THERAPISTS.filter((t) => ACTIVE_THERAPISTS.includes(t)).map(providerLabel)

const ALL_PROVIDERS = 'All Providers'

const FILTER_PROVIDERS = [ALL_PROVIDERS, ...SORTED_THERAPISTS.map(providerLabel)]

/** Filter label → stable therapist id (reviews are matched by resolved id). */
const FILTER_LABEL_TO_ID = new Map(SORTED_THERAPISTS.map((t) => [providerLabel(t), t.id]))

const MONTHS: Record<string, number> = {
  January: 1, February: 2, March: 3, April: 4,
  May: 5, June: 6, July: 7, August: 8,
  September: 9, October: 10, November: 11, December: 12,
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

const INPUT_CLS =
  'w-full px-4 py-3 rounded-xl border border-gray-200 text-sm bg-white ' +
  'focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-400 ' +
  'transition-all duration-150'

// ─── Helpers ─────────────────────────────────────────────────────────────────

function toTimestamp(dateStr: string): number {
  if (!dateStr) return 0
  const m = dateStr.match(/([A-Z][a-z]+) (\d+), (\d{4})/)
  if (!m) return 0
  return new Date(parseInt(m[3]), (MONTHS[m[1]] || 1) - 1, parseInt(m[2])).getTime()
}

function initials(name: string): string {
  if (name === 'Anonymous') return '?'
  return name
    .split(' ')
    .map((w) => w[0] ?? '')
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

// ─── StarDisplay ─────────────────────────────────────────────────────────────

function StarDisplay({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={
            i < rating
              ? 'text-accent-500 fill-accent-500'
              : 'text-gray-200 fill-gray-200'
          }
          aria-hidden
        />
      ))}
    </div>
  )
}

// ─── StarInput (interactive) ─────────────────────────────────────────────────

function StarInput({
  value,
  onChange,
}: {
  value: number
  onChange: (v: number) => void
}) {
  const [hover, setHover] = useState(0)
  return (
    <div className="flex gap-1.5" role="group" aria-label="Choose star rating">
      {[1, 2, 3, 4, 5].map((v) => (
        <button
          key={v}
          type="button"
          onClick={() => onChange(v)}
          onMouseEnter={() => setHover(v)}
          onMouseLeave={() => setHover(0)}
          aria-label={`${v} star${v > 1 ? 's' : ''}`}
          className="focus:outline-none focus:ring-2 focus:ring-accent-400 rounded transition-transform duration-100 ease-out hover:scale-125 active:scale-110"
        >
          <Star
            size={34}
            className={`transition-colors duration-100 ${
              (hover || value) >= v
                ? 'text-accent-500 fill-accent-500'
                : 'text-gray-300 fill-gray-300'
            }`}
          />
        </button>
      ))}
    </div>
  )
}

// ─── ReviewCard ───────────────────────────────────────────────────────────────

function ReviewCard({ review }: { review: ParsedReview }) {
  const [expanded, setExpanded] = useState(false)
  const isLong = review.comment.length > 220
  const displayed =
    isLong && !expanded
      ? review.comment.slice(0, 220).trimEnd() + '…'
      : review.comment

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200 p-5 flex flex-col h-full">
      {/* Top row — avatar + name + badges */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-600 to-primary-700 flex items-center justify-center text-white font-bold text-sm flex-shrink-0 select-none">
            {initials(review.name)}
          </div>
          <div className="min-w-0">
            <div className="font-semibold text-gray-900 text-sm leading-tight truncate">
              {review.name}
            </div>
            <div className="text-xs text-primary-500 leading-tight mt-0.5 truncate">
              {reviewProviderDisplay(review.provider)}
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1 flex-shrink-0">
          {review.verified && (
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-2 py-0.5">
              <Check size={9} aria-hidden />
              Verified
            </span>
          )}
          {review.pending && (
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-700 bg-amber-50 border border-amber-200 rounded-full px-2 py-0.5">
              <Clock size={9} aria-hidden />
              Pending Review
            </span>
          )}
        </div>
      </div>

      {/* Stars + date */}
      <div className="flex items-center justify-between mb-3">
        <StarDisplay rating={review.rating} />
        {review.date && (
          <span className="text-xs text-gray-400">{review.date}</span>
        )}
      </div>

      {/* Comment */}
      <p className="text-gray-700 text-sm leading-relaxed flex-1">
        &ldquo;{displayed}&rdquo;
        {isLong && (
          <button
            onClick={() => setExpanded((e) => !e)}
            className="ml-1 text-primary-600 hover:text-accent-500 font-semibold text-xs transition-colors focus:outline-none focus:underline"
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}
      </p>
    </div>
  )
}

// ─── ReviewProviderSelect ─────────────────────────────────────────────────────
// Used inside the Leave a Review modal. Radix Portal escapes overflow-hidden;
// side="bottom" + avoidCollisions={false} guarantees the list opens downward.

function ReviewProviderSelect({
  value,
  options,
  onChange,
}: {
  value: string
  options: string[]
  onChange: (v: string) => void
}) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          aria-label="Select provider"
          className={`${INPUT_CLS} flex items-center justify-between cursor-pointer`}
        >
          <span className="truncate flex-1 text-left text-gray-700">{value}</span>
          <ChevronDown size={14} className="ml-3 flex-shrink-0 text-gray-400" aria-hidden />
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          side="bottom"
          align="start"
          sideOffset={6}
          avoidCollisions={false}
          style={{ width: 'var(--radix-dropdown-menu-trigger-width)' }}
          className="z-[60] bg-white border border-gray-200 rounded-xl shadow-xl overflow-y-auto max-h-[260px] py-1 outline-none"
        >
          {options.map((p) => (
            <DropdownMenu.Item
              key={p}
              onSelect={() => onChange(p)}
              className={`px-4 py-2.5 text-sm cursor-pointer outline-none select-none transition-colors hover:bg-primary-50 hover:text-primary-700 focus:bg-primary-50 focus:text-primary-700 ${
                value === p
                  ? 'text-primary-700 font-semibold bg-primary-50/60'
                  : 'text-gray-700'
              }`}
            >
              {p}
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}

// ─── LeaveReviewModal ─────────────────────────────────────────────────────────

function LeaveReviewModal({
  onClose,
  onSubmit,
}: {
  onClose: () => void
  onSubmit: (r: ParsedReview) => Promise<void>
}) {
  const [rating, setRating] = useState(0)
  const [name, setName] = useState('')
  const [provider, setProvider] = useState(LEAVE_REVIEW_PROVIDERS[0])
  const [experience, setExperience] = useState('')
  const [comment, setComment] = useState('')
  const [errors, setErrors] = useState<{ rating?: string; comment?: string; submit?: string }>({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const validate = () => {
    const e: typeof errors = {}
    if (!rating) e.rating = 'Please select a rating.'
    if (!comment.trim()) e.comment = 'Please write your review.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate() || submitting) return

    const now = new Date()
    const dateStr = `${MONTH_NAMES[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`
    const fullComment = experience.trim()
      ? `${experience.trim()}\n\n${comment.trim()}`
      : comment.trim()

    const review: ParsedReview = {
      id: `local-${Date.now()}`,
      provider,
      comment: fullComment,
      name: name.trim() || 'Anonymous',
      date: dateStr,
      verified: false,
      pending: true,
      rating,
      source: 'website',
    }

    setSubmitting(true)
    try {
      await onSubmit(review)
      setSubmitted(true)
      setTimeout(onClose, 1800)
    } catch {
      setErrors({ submit: 'Failed to submit. Please try again.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Leave a Review"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-primary-900/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-[760px] max-h-[90vh] flex flex-col overflow-hidden"
      >
        {/* Fixed header — never scrolls */}
        <div className="flex items-start justify-between px-6 py-5 border-b border-gray-100 flex-shrink-0">
          <div>
            <h3 className="text-xl font-bold text-primary-700">Leave a Review</h3>
            <p className="text-sm text-gray-500 mt-0.5">
              Share your experience with our team.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors flex-shrink-0 ml-4 focus:outline-none focus:ring-2 focus:ring-primary-300"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable body — only this scrolls when viewport is small */}
        <div className="overflow-y-auto flex-1 px-6 py-5">
          {submitted ? (
            <div className="py-10 text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                <Check size={28} className="text-emerald-600" />
              </div>
              <p className="text-primary-700 font-bold text-lg">Thank you!</p>
              <p className="text-gray-500 text-sm mt-1">
                Your review has been submitted for review.
              </p>
            </div>
          ) : (
            <form id="review-form" onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Rating */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Rating <span className="text-red-500">*</span>
                </label>
                <StarInput value={rating} onChange={setRating} />
                {errors.rating && (
                  <p className="text-red-500 text-xs mt-1.5">{errors.rating}</p>
                )}
              </div>

              {/* Name + Provider — side by side on sm+ */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Name{' '}
                    <span className="text-gray-400 font-normal">(optional)</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Leave blank to remain anonymous"
                    className={INPUT_CLS}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Provider
                  </label>
                  <ReviewProviderSelect
                    value={provider}
                    options={LEAVE_REVIEW_PROVIDERS}
                    onChange={setProvider}
                  />
                </div>
              </div>

              {/* General Experience */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  General Experience{' '}
                  <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <input
                  type="text"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  placeholder="e.g., Back pain, post-surgical rehab, sports injury…"
                  className={INPUT_CLS}
                />
              </div>

              {/* Review */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Review <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={comment}
                  onChange={(e) => {
                    setComment(e.target.value)
                    const el = e.currentTarget
                    el.style.height = 'auto'
                    el.style.height = `${Math.min(el.scrollHeight, 200)}px`
                  }}
                  placeholder="Tell us about your experience…"
                  className={`${INPUT_CLS} resize-none`}
                  style={{ minHeight: '120px' }}
                />
                {errors.comment && (
                  <p className="text-red-500 text-xs mt-1.5">{errors.comment}</p>
                )}
              </div>

              {errors.submit && (
                <p className="text-red-500 text-xs">{errors.submit}</p>
              )}
            </form>
          )}
        </div>

        {/* Fixed footer buttons — never scrolls */}
        {!submitted && (
          <div className="flex flex-col sm:flex-row sm:justify-end gap-3 px-6 py-4 border-t border-gray-100 flex-shrink-0">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="w-full sm:w-auto px-6 py-3 rounded-xl border-2 border-gray-200 text-gray-600 font-semibold text-sm hover:border-gray-300 hover:bg-gray-50 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-gray-300 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="review-form"
              disabled={submitting}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-primary-600 text-white font-semibold text-sm hover:bg-primary-700 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-primary-400 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? 'Submitting…' : 'Submit Review'}
            </button>
          </div>
        )}
      </motion.div>
    </div>
  )
}

// ─── ProviderSelect ───────────────────────────────────────────────────────────
// Replaces the native <select> so the dropdown is guaranteed to open below the
// trigger. Native selects flip above when near the bottom of the viewport;
// Radix DropdownMenu with avoidCollisions={false} prevents that.

function ProviderSelect({
  value,
  options,
  onChange,
}: {
  value: string
  options: string[]
  onChange: (v: string) => void
}) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          aria-label="Filter by provider"
          className="relative w-full sm:w-auto flex items-center pl-9 pr-8 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-400 transition cursor-pointer min-w-[190px] text-left data-[state=open]:border-primary-400 data-[state=open]:ring-2 data-[state=open]:ring-primary-300"
        >
          <Filter
            size={13}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            aria-hidden
          />
          <span className="truncate text-gray-700">{value}</span>
          <ChevronDown
            size={13}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            aria-hidden
          />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          side="bottom"
          align="start"
          sideOffset={6}
          avoidCollisions={false}
          style={{ width: 'var(--radix-dropdown-menu-trigger-width)' }}
          className="z-50 bg-white border border-gray-200 rounded-xl shadow-lg overflow-y-auto max-h-64 py-1 outline-none"
        >
          {options.map((p) => (
            <DropdownMenu.Item
              key={p}
              onSelect={() => onChange(p)}
              className={`px-4 py-2.5 text-sm cursor-pointer outline-none select-none transition-colors hover:bg-primary-50 hover:text-primary-700 focus:bg-primary-50 focus:text-primary-700 ${
                value === p
                  ? 'text-primary-700 font-semibold bg-primary-50/60'
                  : 'text-gray-700'
              }`}
            >
              {p}
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}

// ─── ReviewsSection (main export — replaces old Testimonials) ─────────────────

export default function Testimonials() {
  const [reviews, setReviews] = useState<ParsedReview[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [providerFilter, setProviderFilter] = useState(ALL_PROVIDERS)
  const [sort, setSort] = useState<SortOption>('relevant')
  const [page, setPage] = useState(1)
  const [showModal, setShowModal] = useState(false)

  // Fetch reviews from Supabase via API route on mount
  useEffect(() => {
    fetch('/api/reviews')
      .then((r) => r.json())
      .then((json) => {
        if (json.success) setReviews(json.reviews ?? [])
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const summary = useMemo(() => {
    const total = reviews.length
    const avg =
      total > 0
        ? (reviews.reduce((s, r) => s + r.rating, 0) / total).toFixed(1)
        : '5.0'
    return { total, avg }
  }, [reviews])

  const filtered = useMemo(() => {
    let result = reviews

    if (providerFilter !== ALL_PROVIDERS) {
      const id = FILTER_LABEL_TO_ID.get(providerFilter)
      result = result.filter((r) => resolveReviewProvider(r.provider)?.id === id)
    }

    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(
        (r) =>
          r.comment.toLowerCase().includes(q) ||
          r.provider.toLowerCase().includes(q) ||
          reviewProviderDisplay(r.provider).toLowerCase().includes(q) ||
          r.name.toLowerCase().includes(q),
      )
    }

    switch (sort) {
      case 'newest':
        return [...result].sort(
          (a, b) => toTimestamp(b.date) - toTimestamp(a.date),
        )
      case 'oldest':
        return [...result].sort(
          (a, b) => toTimestamp(a.date) - toTimestamp(b.date),
        )
      case 'highest':
        return [...result].sort((a, b) => b.rating - a.rating)
      case 'lowest':
        return [...result].sort((a, b) => a.rating - b.rating)
      default:
        // relevant: pending (just submitted) float to top
        return [...result].sort(
          (a, b) => (b.pending ? 1 : 0) - (a.pending ? 1 : 0),
        )
    }
  }, [reviews, providerFilter, search, sort])

  const totalPages = Math.max(1, Math.ceil(filtered.length / REVIEWS_PER_PAGE))

  const paginated = useMemo(() => {
    const start = (page - 1) * REVIEWS_PER_PAGE
    return filtered.slice(start, start + REVIEWS_PER_PAGE)
  }, [filtered, page])

  const handleSearch = useCallback((v: string) => {
    setSearch(v)
    setPage(1)
  }, [])

  const handleProvider = useCallback((v: string) => {
    setProviderFilter(v)
    setPage(1)
  }, [])

  const handleSort = useCallback((v: SortOption) => {
    setSort(v)
    setPage(1)
  }, [])

  const handleSubmitReview = useCallback(async (review: ParsedReview) => {
    const res = await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        rating:   review.rating,
        name:     review.name === 'Anonymous' ? undefined : review.name,
        provider: review.provider,
        comment:  review.comment,
      }),
    })
    const json = await res.json()
    if (!json.success) throw new Error(json.message || 'Failed to submit review')
    // Optimistic: show the new review at the top with pending badge
    setReviews((prev) => [
      { ...review, id: json.review?.id ?? review.id, source: 'website' as const },
      ...prev,
    ])
  }, [])

  const pageNumbers: (number | null)[] = useMemo(() => {
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i + 1)
    if (page <= 3) return [1, 2, 3, 4, null, totalPages]
    if (page >= totalPages - 2)
      return [1, null, totalPages - 3, totalPages - 2, totalPages - 1, totalPages]
    return [1, null, page - 1, page, page + 1, null, totalPages]
  }, [page, totalPages])

  const resultStart = filtered.length === 0 ? 0 : (page - 1) * REVIEWS_PER_PAGE + 1
  const resultEnd = Math.min(page * REVIEWS_PER_PAGE, filtered.length)

  return (
    <>
      <section
        id="reviews"
        className="py-24 bg-gradient-to-b from-white to-cream-light"
        aria-label="Patient reviews"
      >
        {/* Background decorations */}
        <div
          className="absolute top-0 left-0 w-72 h-72 bg-accent-400/5 rounded-full blur-3xl pointer-events-none"
          aria-hidden
        />
        <div
          className="absolute bottom-0 right-0 w-72 h-72 bg-primary-600/5 rounded-full blur-3xl pointer-events-none"
          aria-hidden
        />

        <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-600 rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
              <Star size={14} className="fill-accent-500 text-accent-500" aria-hidden />
              Patient Reviews
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-primary-700 mb-4">
              What Our Patients{' '}
              <span
                className="bg-gradient-to-r from-accent-500 to-accent-400 bg-clip-text text-transparent italic"
                style={{ paddingTop: '0.05em', paddingBottom: '0.15em' }}
              >
                Are Saying
              </span>
            </h2>
            <p className="text-gray-600 text-lg max-w-xl mx-auto">
              Real stories from real patients across New York City.
            </p>
          </motion.div>

          {/* Summary card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8 mb-8"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              {/* Left: rating number + metric bars */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                {/* Big number */}
                <div className="text-center sm:text-left flex-shrink-0">
                  <div className="text-5xl font-black text-primary-700 leading-none">
                    {summary.avg}
                  </div>
                  <div className="flex justify-center sm:justify-start mt-2">
                    <StarDisplay rating={5} size={20} />
                  </div>
                  <div className="text-xs text-gray-500 mt-1.5 font-medium">
                    {summary.total} reviews
                  </div>
                </div>

                <div className="hidden sm:block h-16 w-px bg-gray-100 flex-shrink-0" />

                {/* Metric bars */}
                <div className="flex flex-col gap-2.5">
                  {[
                    { label: 'Overall Rating', value: 5.0 },
                    { label: 'Wait Time', value: 4.9 },
                    { label: 'Bedside Manner', value: 5.0 },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex items-center gap-3">
                      <span className="text-sm text-gray-600 w-36 flex-shrink-0">
                        {label}
                      </span>
                      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden w-28 flex-shrink-0">
                        <div
                          className="h-full bg-accent-500 rounded-full"
                          style={{ width: `${(value / 5) * 100}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-primary-700">
                        {value.toFixed(1)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Leave a Review CTA */}
              <button
                onClick={() => setShowModal(true)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-xl font-semibold text-sm hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-400 flex-shrink-0 self-start md:self-center"
              >
                <MessageSquare size={16} aria-hidden />
                Leave a Review
              </button>
            </div>
          </motion.div>

          {/* Toolbar: search + provider filter + [source filter] + sort */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex flex-col sm:flex-row gap-3 mb-4"
          >
            {/* Search */}
            <div className="relative flex-1">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                aria-hidden
              />
              <input
                type="search"
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search reviews, providers, names…"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-400 transition bg-white"
                aria-label="Search reviews"
              />
            </div>

            {/* Provider filter — custom dropdown guaranteed to open below */}
            <div className="flex-shrink-0">
              <ProviderSelect
                value={providerFilter}
                options={FILTER_PROVIDERS}
                onChange={handleProvider}
              />
            </div>

            {/* Sort */}
            <select
              value={sort}
              onChange={(e) => handleSort(e.target.value as SortOption)}
              aria-label="Sort reviews"
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-400 transition bg-white appearance-none cursor-pointer min-w-[160px]"
            >
              <option value="relevant">Most Relevant</option>
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
              <option value="highest">Highest Rating</option>
              <option value="lowest">Lowest Rating</option>
            </select>
          </motion.div>

          {/* Results count */}
          {!loading && (
            <p className="text-sm text-gray-500 mb-5">
              {filtered.length === 0
                ? 'No reviews match your search.'
                : `Showing ${resultStart}–${resultEnd} of ${filtered.length} review${filtered.length !== 1 ? 's' : ''}`}
            </p>
          )}

          {/* Loading skeleton */}
          {loading ? (
            <div className="py-16 text-center">
              <div className="w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-gray-500 text-sm mt-3">Loading reviews…</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-gray-400 text-lg">No reviews found.</p>
              <button
                onClick={() => {
                  handleSearch('')
                  handleProvider('All Providers')
                }}
                className="mt-4 text-sm text-primary-600 hover:text-accent-500 font-semibold transition-colors focus:outline-none focus:underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <AnimatePresence mode="popLayout">
                {paginated.map((review, i) => (
                  <motion.div
                    key={review.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.18, delay: Math.min(i * 0.03, 0.18) }}
                  >
                    <ReviewCard review={review} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}

          {/* Pagination */}
          {!loading && totalPages > 1 && (
            <nav
              className="flex items-center justify-center gap-1.5"
              aria-label="Review pages"
            >
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                aria-label="Previous page"
                className="w-9 h-9 rounded-xl border border-gray-200 flex items-center justify-center text-gray-500 hover:border-primary-400 hover:text-primary-600 disabled:opacity-40 disabled:cursor-not-allowed transition focus:outline-none focus:ring-2 focus:ring-primary-300"
              >
                <ChevronLeft size={16} />
              </button>

              {pageNumbers.map((n, i) =>
                n === null ? (
                  <span
                    key={`ellipsis-${i}`}
                    className="px-1 text-gray-400 text-sm select-none"
                  >
                    …
                  </span>
                ) : (
                  <button
                    key={n}
                    onClick={() => setPage(n as number)}
                    aria-label={`Page ${n}`}
                    aria-current={page === n ? 'page' : undefined}
                    className={`w-9 h-9 rounded-xl text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-primary-300 ${
                      page === n
                        ? 'bg-primary-600 text-white border border-primary-600'
                        : 'border border-gray-200 text-gray-600 hover:border-primary-400 hover:text-primary-600'
                    }`}
                  >
                    {n}
                  </button>
                ),
              )}

              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                aria-label="Next page"
                className="w-9 h-9 rounded-xl border border-gray-200 flex items-center justify-center text-gray-500 hover:border-primary-400 hover:text-primary-600 disabled:opacity-40 disabled:cursor-not-allowed transition focus:outline-none focus:ring-2 focus:ring-primary-300"
              >
                <ChevronRight size={16} />
              </button>
            </nav>
          )}
        </div>
      </section>

      {/* Leave a Review modal */}
      <AnimatePresence>
        {showModal && (
          <LeaveReviewModal
            onClose={() => setShowModal(false)}
            onSubmit={handleSubmitReview}
          />
        )}
      </AnimatePresence>
    </>
  )
}
