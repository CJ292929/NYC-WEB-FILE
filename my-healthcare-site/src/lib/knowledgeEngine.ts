/**
 * Knowledge base engine — server-side only.
 * Builds a searchable index from all clinic data files + extracted DOCX content.
 * Imported only by /api/chat/message/route.ts
 */

import { FAQS } from '@/data/faqs'
import { SERVICES } from '@/data/services'
import { CLINIC_LOCATIONS, IN_HOME_SERVICE_AREAS } from '@/data/locations'
import { INSURANCE_PROVIDERS } from '@/data/insurance'
import { ACTIVE_THERAPISTS as THERAPISTS } from '@/data/therapists'

interface KnowledgeEntry {
  id: string
  content: string
  keywords: string[]
}

interface DocEntry {
  question?: string
  answer?: string
  content?: string
}

interface DocFile {
  source: string
  entries: DocEntry[]
}

function words(text: string, minLen = 2): string[] {
  return text
    .toLowerCase()
    .split(/\W+/)
    .filter(w => w.length >= minLen)
}

function buildEntries(): KnowledgeEntry[] {
  const entries: KnowledgeEntry[] = []

  // ── FAQs ──────────────────────────────────────────────────────────────────
  for (const faq of FAQS) {
    entries.push({
      id: `faq-${faq.id}`,
      content: faq.answer,
      keywords: [
        ...faq.keywords,
        ...words(faq.question, 3),
        faq.category.toLowerCase(),
      ],
    })
  }

  // ── Services ──────────────────────────────────────────────────────────────
  for (const svc of SERVICES) {
    const nameWords = words(svc.name, 3)
    const content = [
      svc.shortDescription,
      ...svc.fullDescription,
      `Key benefits: ${svc.benefits.join('. ')}`,
      `Who benefits: ${svc.whoIsItFor.join('. ')}`,
      `Session duration: ${svc.duration}`,
    ].join('\n\n')

    entries.push({
      id: `svc-${svc.slug}`,
      content,
      keywords: [
        ...nameWords,
        svc.slug.replace(/-/g, ' '),
        svc.category.toLowerCase(),
        ...words(svc.shortDescription, 4),
        ...words(svc.benefits.join(' '), 5),
        ...words(svc.whoIsItFor.join(' '), 5),
      ],
    })

    // Service-specific Q&As
    for (let i = 0; i < svc.faqs.length; i++) {
      const sf = svc.faqs[i]
      entries.push({
        id: `svc-faq-${svc.slug}-${i}`,
        content: sf.answer,
        keywords: [
          ...nameWords,
          ...words(sf.question, 3),
        ],
      })
    }
  }

  // ── Locations ─────────────────────────────────────────────────────────────
  for (const loc of CLINIC_LOCATIONS) {
    const content = [
      `${loc.name} Clinic`,
      `Address: ${loc.address}, ${loc.city}, ${loc.state} ${loc.zip}`,
      `Phone: ${loc.phone}`,
      `Hours: ${loc.hours.join(' | ')}`,
      `Parking: ${loc.parkingInfo}`,
      `Transit: ${loc.transitInfo}`,
      loc.description,
      `Services offered: ${loc.services.join(', ')}`,
    ].join('\n')

    entries.push({
      id: `loc-${loc.id}`,
      content,
      keywords: [
        ...words(loc.name, 3),
        loc.city.toLowerCase(),
        ...words(loc.address, 3),
        ...loc.services.map(s => s.toLowerCase()),
        'location', 'clinic', 'office', 'address', 'hours', 'open', 'where', 'parking', 'transit',
      ],
    })
  }

  // ── Insurance ─────────────────────────────────────────────────────────────
  const insuranceNames = INSURANCE_PROVIDERS.map(p => p.name)
  entries.push({
    id: 'insurance',
    content: `We accept the following insurance plans:\n${insuranceNames.join(', ')}.\n\nWe accept Medicare Part B for both in-home and outpatient physical therapy. Medicare typically covers PT when it is medically necessary. If you don't see your insurance listed, please call us at 347-997-0221 — we may still be able to help. Our team handles all insurance paperwork and billing so you can focus on your recovery.`,
    keywords: [
      'insurance', 'cover', 'accept', 'plan', 'coverage', 'pay', 'cost', 'billing',
      'copay', 'deductible', 'out of pocket', 'network', 'in-network',
      'medicare', 'medicaid', 'aetna', 'united', 'cigna', 'blue cross', 'humana',
      'emblem', 'oxford', 'fidelis', 'metroplus', 'healthfirst', 'anthem',
      ...insuranceNames.map(n => n.toLowerCase()),
    ],
  })

  // ── Service areas ─────────────────────────────────────────────────────────
  const areaText = IN_HOME_SERVICE_AREAS.map(
    a => `${a.borough}: ${a.neighborhoods.join(', ')}`
  ).join('\n')
  entries.push({
    id: 'service-areas',
    content: `We provide in-home physical therapy across Manhattan, Brooklyn, and Queens:\n${areaText}\n\nWe also have clinic locations in Midtown Manhattan (25 W 45th St), Woodside Queens (41-35 67th St), and Astoria/LIC (23-08 30th Ave).`,
    keywords: [
      'area', 'serve', 'borough', 'location', 'where', 'neighborhood', 'travel', 'come to',
      'home visit', 'in-home', 'manhattan', 'brooklyn', 'queens', 'nyc',
      'astoria', 'woodside', 'midtown', 'lic', 'long island city',
      ...IN_HOME_SERVICE_AREAS.flatMap(a => [
        a.borough.toLowerCase(),
        ...a.neighborhoods.map(n => n.toLowerCase()),
      ]),
    ],
  })

  // ── Therapists ────────────────────────────────────────────────────────────
  const therapistList = THERAPISTS.map(t => `• ${t.name}, ${t.credentials}`).join('\n')
  entries.push({
    id: 'therapists',
    content: `NYC Home Rehab's team of ${THERAPISTS.length} clinicians includes physical therapists, physical therapist assistants, licensed massage therapists, and a licensed acupuncturist. Our team specializes in orthopedics, neurology, geriatrics, pelvic health, sports rehabilitation, and more. The clinic was founded by Dr. Jerome T. Rivera Jr., PT, DPT.\n\nOur team:\n${therapistList}`,
    keywords: [
      'therapist', 'team', 'staff', 'doctor', 'dpt', 'licensed', 'who', 'qualified',
      'specialist', 'credentials', 'experience', 'founder', 'jerome', 'rivera',
      ...THERAPISTS.flatMap(t => words(t.name, 2)),
    ],
  })

  for (const t of THERAPISTS) {
    entries.push({
      id: `therapist-${t.id}`,
      content: [
        `${t.name}, ${t.credentials}`,
        t.title,
        t.shortBio,
        `Specializations: ${t.specializations.join(', ')}`,
        `Education: ${t.education.join(', ')}`,
        ...(t.languages ? [`Languages: ${t.languages.join(', ')}`] : []),
      ].join('\n'),
      keywords: [
        ...words(t.name, 2),
        t.credentials.toLowerCase(),
        ...t.serviceTypes.map(s => s.toLowerCase()),
        ...words(t.title, 4),
        ...t.specializations.flatMap(s => words(s, 4)),
      ],
    })
  }

  // ── Contact & general ─────────────────────────────────────────────────────
  entries.push({
    id: 'contact',
    content: 'Contact NYC Home Rehab Physical Therapy:\n• Phone: 347-997-0221\n• Email: info@nychomerehab.com\n\nHours: Monday–Friday 7 AM–8 PM, Saturday 8 AM–5 PM, Sunday by appointment.\n\nWe\'re available 7 days a week and respond quickly. You can also book online anytime.',
    keywords: [
      'contact', 'call', 'phone', 'email', 'reach', 'number', 'speak', 'talk',
      'hours', 'open', 'available', 'monday', 'saturday', 'sunday', 'weekend',
      '347', '0221', 'info@',
    ],
  })

  entries.push({
    id: 'about',
    content: 'NYC Home Rehab Physical Therapy is a leading provider of in-home and outpatient physical therapy services across Manhattan, Brooklyn, and Queens. Founded by Dr. Jerome T. Rivera Jr., PT, DPT, we specialize in bringing expert, personalized rehabilitation directly to patients in the comfort of their own homes. Meet our care team on our Meet Our Therapists page, where the credentials of each clinician are listed. We offer 21+ specialized services. No referral needed — New York State allows direct access to physical therapy.',
    keywords: [
      'about', 'nyc home rehab', 'company', 'who are', 'what is', 'founded',
      'history', 'mission', 'overview', 'clinic', 'practice', 'organization',
    ],
  })

  return entries
}

function scoreEntry(
  entry: KnowledgeEntry,
  queryLower: string,
  queryWords: string[]
): number {
  let s = 0

  for (const kw of entry.keywords) {
    const k = kw.toLowerCase().trim()
    if (k.length < 2) continue

    if (queryLower.includes(k)) {
      s += k.length > 6 ? 5 : k.length > 4 ? 3 : k.length > 2 ? 2 : 1
    } else {
      for (const w of queryWords) {
        if (w.length < 3) continue
        if (k.includes(w) || w.includes(k)) s += 1
      }
    }
  }

  // Bonus: content itself contains query words
  const cLower = entry.content.toLowerCase()
  for (const w of queryWords) {
    if (w.length > 4 && cLower.includes(w)) s += 0.5
  }

  return s
}

// Use conversation history to expand short/follow-up queries
function expandQuery(
  query: string,
  history: { role: string; content: string }[]
): string {
  const isFollowUp =
    query.split(' ').length < 5 ||
    /^(what about|and|also|how about|for that|does it|can it|is it|are they|do they|how much|how long|when can|tell me more|more about|more info|which one|which|that one)/i.test(
      query
    )

  if (isFollowUp && history.length > 0) {
    const lastUser = [...history].reverse().find(h => h.role === 'user')
    if (lastUser && lastUser.content !== query) {
      return `${lastUser.content} ${query}`
    }
  }

  return query
}

let _entries: KnowledgeEntry[] | null = null

function getEntries(): KnowledgeEntry[] {
  if (_entries) return _entries

  _entries = buildEntries()

  // Load extracted DOCX knowledge (generated at build time)
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const docData = require('../data/docKnowledge.json') as DocFile[]
    for (const doc of docData) {
      for (let i = 0; i < doc.entries.length; i++) {
        const e = doc.entries[i]
        if (e.question && e.answer) {
          _entries.push({
            id: `doc-${i}`,
            content: e.answer,
            keywords: words(e.question, 3),
          })
        } else if (e.content && e.content.length > 25) {
          _entries.push({
            id: `doc-text-${i}`,
            content: e.content,
            keywords: words(e.content, 5).slice(0, 25),
          })
        }
      }
    }
  } catch {
    // docKnowledge.json not found — that's fine, continue with structured data only
  }

  return _entries
}

export interface KnowledgeResult {
  content: string
  confidence: number
}

export function searchKnowledge(
  query: string,
  history: { role: string; content: string }[] = []
): KnowledgeResult {
  if (!query.trim()) {
    return {
      content:
        "I'm here to help! Ask me anything about NYC Home Rehab Physical Therapy — our services, insurance, locations, therapists, or how to get started.",
      confidence: 1,
    }
  }

  const effectiveQuery = expandQuery(query, history)
  const queryLower = effectiveQuery.toLowerCase()
  const queryWords = queryLower.split(/\W+/).filter(w => w.length > 2)

  const entries = getEntries()

  const scored = entries
    .map(e => ({ e, s: scoreEntry(e, queryLower, queryWords) }))
    .filter(({ s }) => s > 0)
    .sort((a, b) => b.s - a.s)

  if (scored.length === 0 || scored[0].s < 2) {
    return {
      content:
        "I couldn't find information about that. Please call our office at 347-997-0221 and one of our team members will be happy to assist you.",
      confidence: 0,
    }
  }

  return {
    content: scored[0].e.content.trim(),
    confidence: scored[0].s,
  }
}
