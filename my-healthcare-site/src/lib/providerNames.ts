import { THERAPISTS, type Therapist } from '@/data/therapists'

/**
 * Provider display + review matching.
 *
 * Labels are always "<verified name>, <credential suffix>" — no title is
 * prepended. Doctoral credentials appear only when they are part of the
 * therapist's own `credentials` field (e.g. "PT, DPT").
 *
 * Stored reviews carry a free-text provider string (no provider ID), and older
 * rows were saved as "Dr. <name>, <credentials>". Matching is exact: strip only
 * a literal leading "Dr. ", take the name before the first comma, and compare
 * it to the therapist's current name or an explicit `legacyReviewNames` alias.
 * No fuzzy matching; stored reviews are never rewritten.
 */

export function providerLabel(t: Pick<Therapist, 'name' | 'credentials'>): string {
  return `${t.name}, ${t.credentials}`
}

function storedProviderName(stored: string): string {
  const withoutTitle = stored.trim().replace(/^Dr\. /, '')
  const comma = withoutTitle.indexOf(',')
  return (comma === -1 ? withoutTitle : withoutTitle.slice(0, comma)).trim()
}

const BY_NAME = new Map<string, Therapist>()
for (const t of THERAPISTS) {
  BY_NAME.set(t.name, t)
  for (const alias of t.legacyReviewNames ?? []) BY_NAME.set(alias, t)
}

/** Resolve a stored review's provider string to a therapist, or undefined. */
export function resolveReviewProvider(stored: string): Therapist | undefined {
  return BY_NAME.get(storedProviderName(stored))
}

/** Label to show on a review card: current verified label when resolvable. */
export function reviewProviderDisplay(stored: string): string {
  const t = resolveReviewProvider(stored)
  return t ? providerLabel(t) : stored.trim().replace(/^Dr\. /, '')
}
