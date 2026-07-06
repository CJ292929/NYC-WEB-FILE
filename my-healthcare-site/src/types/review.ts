// ─── Review source ────────────────────────────────────────────────────────────

export type ReviewSource = 'website' | 'manual'

// ─── DB row shape (mirrors the reviews table exactly) ────────────────────────

export interface Review {
  id: string
  source: ReviewSource
  reviewer_name: string
  reviewer_photo?: string | null
  reviewer_profile?: string | null
  provider?: string | null
  rating: number
  review_text: string
  review_date?: string | null
  relative_time?: string | null
  verified: boolean
  published: boolean
  helpful_count: number
  created_at: string
  updated_at: string
}

// ─── Shape used by the Testimonials UI ───────────────────────────────────────
// Matches the ParsedReview interface already in Testimonials.tsx so the
// component can consume it without reshaping.

export interface ReviewDisplay {
  id: string
  provider: string
  comment: string
  name: string
  date: string
  verified: boolean
  pending: boolean
  rating: number
  source: ReviewSource
}

// ─── POST /api/reviews payload ───────────────────────────────────────────────

export interface SubmitReviewPayload {
  rating: number
  name?: string
  provider: string
  comment: string
}

// ─── Homepage helpers ─────────────────────────────────────────────────────────

export interface ReviewStats {
  total: number
  average: number
}
