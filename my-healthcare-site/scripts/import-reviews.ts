/**
 * One-time import: final_reviews.json → Supabase reviews table
 *
 * Run once after creating the reviews table:
 *   npx tsx scripts/import-reviews.ts
 *
 * Requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY
 * in your .env.local (loaded automatically by dotenv below).
 */

import { createClient } from '@supabase/supabase-js'
import * as fs from 'fs'
import * as path from 'path'

// Load .env.local without requiring dotenv package
const envPath = path.resolve(__dirname, '../.env.local')
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf-8').split('\n')) {
    const [key, ...rest] = line.split('=')
    if (key && !key.startsWith('#') && rest.length) {
      process.env[key.trim()] = rest.join('=').trim().replace(/^["']|["']$/g, '')
    }
  }
}

// ─── Supabase admin client ────────────────────────────────────────────────────

const supabaseUrl  = process.env.NEXT_PUBLIC_SUPABASE_URL!
const serviceKey   = process.env.SUPABASE_SERVICE_ROLE_KEY!

if (!supabaseUrl || !serviceKey) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
})

// ─── Types ────────────────────────────────────────────────────────────────────

interface RawReview {
  provider: string
  comment: string
  patient_info?: string
  date?: string
}

// ─── Parsing (mirrors the logic in Testimonials.tsx) ─────────────────────────

const MONTHS: Record<string, number> = {
  January: 1, February: 2, March: 3, April: 4,
  May: 5, June: 6, July: 7, August: 8,
  September: 9, October: 10, November: 11, December: 12,
}

function parsePatientInfo(raw: string): { name: string; date: string; dateIso: string; verified: boolean } {
  const verified      = raw.includes('Verified patient')
  const initialsHidden = raw.includes('Initials hidden')
  const dateMatch     = raw.match(/([A-Z][a-z]+ \d+, \d{4})/)
  const date          = dateMatch ? dateMatch[1] : ''
  let name = raw
    .replace(date, '')
    .replace('Verified patient', '')
    .replace('Initials hidden', '')
    .replace(/\.$/, '')
    .trim()
  if (!name || initialsHidden) name = 'Anonymous'

  let dateIso = ''
  if (date) {
    const m = date.match(/([A-Z][a-z]+) (\d+), (\d{4})/)
    if (m) {
      const mm = String(MONTHS[m[1]] ?? 1).padStart(2, '0')
      const dd = String(m[2]).padStart(2, '0')
      dateIso = `${m[3]}-${mm}-${dd}`
    }
  }

  return { name, date, dateIso, verified }
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  const jsonPath = path.resolve(__dirname, '../src/data/final_reviews.json')
  const raw: RawReview[] = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'))

  console.log(`Importing ${raw.length} reviews from final_reviews.json…`)

  let inserted = 0
  let skipped  = 0
  let errors   = 0

  for (const r of raw) {
    const { name, date, dateIso, verified } = parsePatientInfo(r.patient_info ?? r.date ?? '')

    const record = {
      source:        'manual' as const,
      reviewer_name: name,
      provider:      r.provider,
      rating:        5,
      review_text:   r.comment,
      review_date:   dateIso || null,
      relative_time: date || null,
      verified,
      published:     true,
    }

    const { error } = await supabase.from('reviews').insert(record)
    if (error) {
      console.error(`  ✗ Error inserting "${r.comment.slice(0, 40)}…": ${error.message}`)
      errors++
    } else {
      inserted++
      process.stdout.write(`  ✓ ${inserted}/${raw.length}\r`)
    }
  }

  if (inserted > 0) process.stdout.write('\n')

  console.log(`\nDone. Inserted: ${inserted} | Skipped: ${skipped} | Errors: ${errors}`)
}

main().catch((err) => {
  console.error('Unexpected error:', err)
  process.exit(1)
})
