import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { getPublishedReviews, insertReview, reviewToDisplay } from '@/lib/reviews'
import type { ReviewDisplay } from '@/types/review'
import scrapedData from '@/data/google_reviews.json'

const scrapedReviews = scrapedData as unknown as ReviewDisplay[]

// ─── GET /api/reviews ─────────────────────────────────────────────────────────
// Returns Supabase reviews merged with statically scraped Google reviews.

export async function GET() {
  try {
    const dbReviews = await getPublishedReviews()
    const dbDisplayed = dbReviews.map(reviewToDisplay)

    // Merge: DB reviews first, then scraped (deduplicate by id as safety net)
    const seen = new Set(dbDisplayed.map((r) => r.id))
    const merged: ReviewDisplay[] = [
      ...dbDisplayed,
      ...scrapedReviews.filter((r) => !seen.has(r.id)),
    ]

    return NextResponse.json({ success: true, reviews: merged })
  } catch (error) {
    console.error('GET /api/reviews error:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to fetch reviews.' },
      { status: 500 },
    )
  }
}

// ─── POST /api/reviews ────────────────────────────────────────────────────────
// Accepts a new website review and inserts it into Supabase.

const submitSchema = z.object({
  rating:   z.number().int().min(1).max(5),
  name:     z.string().max(100).optional(),
  provider: z.string().min(1, 'Provider is required'),
  comment:  z.string().min(5, 'Review must be at least 5 characters').max(2000),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const result = submitSchema.safeParse(body)

    if (!result.success) {
      return NextResponse.json(
        { success: false, errors: result.error.flatten().fieldErrors },
        { status: 400 },
      )
    }

    const review = await insertReview(result.data)
    if (!review) {
      return NextResponse.json(
        { success: false, message: 'Failed to save review. Please try again.' },
        { status: 500 },
      )
    }

    return NextResponse.json(
      { success: true, review: reviewToDisplay(review) },
      { status: 201 },
    )
  } catch (error) {
    console.error('POST /api/reviews error:', error)
    return NextResponse.json(
      { success: false, message: 'Something went wrong. Please try again.' },
      { status: 500 },
    )
  }
}
