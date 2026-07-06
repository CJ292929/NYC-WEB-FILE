import { supabaseAdmin } from '@/lib/supabase/server'
import type { Review, ReviewDisplay, ReviewSource, ReviewStats, SubmitReviewPayload } from '@/types/review'

// ─── Helpers ─────────────────────────────────────────────────────────────────

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

function formatIsoDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number)
  return `${MONTH_NAMES[month - 1]} ${day}, ${year}`
}

export function reviewToDisplay(r: Review): ReviewDisplay {
  return {
    id: r.id,
    provider: r.provider ?? '',
    comment: r.review_text,
    name: r.reviewer_name,
    date: r.relative_time ?? (r.review_date ? formatIsoDate(r.review_date) : ''),
    verified: r.verified,
    pending: false,
    rating: r.rating,
    source: r.source,
  }
}

// ─── Queries ─────────────────────────────────────────────────────────────────

export async function getPublishedReviews(): Promise<Review[]> {
  const { data, error } = await supabaseAdmin
    .from('reviews')
    .select('*')
    .eq('published', true)
    .order('review_date', { ascending: false, nullsFirst: false })
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Failed to fetch reviews:', error)
    return []
  }
  return data ?? []
}

export async function getReviewStats(): Promise<ReviewStats> {
  const { data, error } = await supabaseAdmin
    .from('reviews')
    .select('rating')
    .eq('published', true)

  if (error || !data) {
    return { total: 0, average: 5.0 }
  }

  const total = data.length
  const average = total > 0
    ? Math.round((data.reduce((s, r) => s + r.rating, 0) / total) * 10) / 10
    : 5.0

  return { total, average }
}

// ─── Mutations ────────────────────────────────────────────────────────────────

export async function insertReview(payload: SubmitReviewPayload): Promise<Review | null> {
  const now = new Date()
  const dateStr = `${MONTH_NAMES[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`

  const { data, error } = await supabaseAdmin
    .from('reviews')
    .insert({
      source: 'website' as ReviewSource,
      reviewer_name: payload.name?.trim() || 'Anonymous',
      provider: payload.provider,
      rating: payload.rating,
      review_text: payload.comment.trim(),
      review_date: now.toISOString().split('T')[0],
      relative_time: dateStr,
      verified: false,
      published: true,
    })
    .select('*')
    .single()

  if (error) {
    console.error('Failed to insert review:', error)
    return null
  }
  return data
}
