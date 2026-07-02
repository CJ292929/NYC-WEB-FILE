import { FAQS } from '@/data/faqs'
import { FAQ, FAQMatch, ChatIntent, QuickAction } from '@/types/chat'

export function matchFAQ(query: string): FAQMatch[] {
  const lower = query.toLowerCase()
  const words = lower.split(/\s+/).filter((w) => w.length > 2)

  const scored: FAQMatch[] = FAQS.map((faq) => {
    let score = 0

    faq.keywords.forEach((keyword) => {
      const kw = keyword.toLowerCase()
      if (lower.includes(kw)) {
        score += kw.length > 4 ? 3 : 2
      } else {
        words.forEach((word) => {
          if (word.includes(kw) || kw.includes(word)) score += 1
        })
      }
    })

    // Category word bonus
    faq.category
      .toLowerCase()
      .split(' ')
      .forEach((cw) => {
        if (cw.length > 3 && lower.includes(cw)) score += 2
      })

    // Question word overlap bonus
    faq.question
      .toLowerCase()
      .split(/\s+/)
      .filter((w) => w.length > 3)
      .forEach((qw) => {
        if (lower.includes(qw)) score += 1
      })

    return { faq, score }
  })

  return scored
    .filter((m) => m.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
}

export function detectIntent(query: string): ChatIntent {
  const lower = query.toLowerCase()

  const bookingWords = ['book', 'appointment', 'schedule', 'reserve', 'get started', 'start treatment', 'sign up']
  const contactWords = ['call', 'phone', 'contact', 'reach', 'number', 'email', 'speak', 'talk']
  const greetingWords = ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening', 'howdy']
  const farewellWords = ['bye', 'goodbye', 'thanks', 'thank you', "that's all", 'thats all', 'done']

  if (greetingWords.some((w) => lower.includes(w))) return 'greeting'
  if (farewellWords.some((w) => lower.includes(w))) return 'farewell'
  if (bookingWords.some((w) => lower.includes(w))) return 'booking'
  if (contactWords.some((w) => lower.includes(w))) return 'contact'
  if (query.includes('?') || /^(what|how|when|where|why|who|is|do|can|does|are)/i.test(query))
    return 'question'

  return 'unknown'
}

const GREETINGS = [
  "Hi there! 👋 I'm here to help with questions about NYC Home Rehab Physical Therapy. What can I help you with today?",
  'Hello! Welcome to NYC Home Rehab PT. How can I assist you today?',
  "Hey there! 👋 Happy to help you learn about our services. What's on your mind?",
]

export function getGreeting(): string {
  return GREETINGS[Math.floor(Math.random() * GREETINGS.length)]
}

export function getInitialActions(): QuickAction[] {
  return [
    { id: 'ia-book', label: '📅 Book Appointment', action: 'book' },
    { id: 'ia-questions', label: '💬 Common Questions', action: 'category', value: 'questions' },
    { id: 'ia-areas', label: '📍 Areas We Serve', action: 'faq', value: 'areas-served' },
    { id: 'ia-insurance', label: '🏥 Insurance Info', action: 'faq', value: 'insurance-accepted' },
  ]
}

export function getNoMatchResponse(): { content: string; actions: QuickAction[] } {
  return {
    content:
      "I'm not sure about that, but I'd love to help! Here are some ways I can assist:",
    actions: [
      { id: 'nm-questions', label: '💬 See Common Questions', action: 'category', value: 'questions' },
      { id: 'nm-call', label: '📞 Call Our Team', action: 'call' },
      { id: 'nm-book', label: '📅 Book Appointment', action: 'book' },
    ],
  }
}

export function getBookingResponse(): { content: string; actions: QuickAction[] } {
  return {
    content:
      "Great choice! Booking is quick and easy. You can book online right now or give us a call at 347-997-0221.",
    actions: [
      { id: 'br-book', label: '📅 Book Now', action: 'book' },
      { id: 'br-call', label: '📞 Call Us', action: 'call' },
    ],
  }
}

export function getFarewellResponse(): string {
  return "Thanks for chatting with us! If you have more questions later, we're always here. Have a great day! 😊"
}

export function generateSessionId(): string {
  return `chat_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

export function getFAQById(id: string): FAQ | undefined {
  return FAQS.find((f) => f.id === id)
}

export function getCategoryFAQActions(category: string): QuickAction[] {
  return FAQS.filter((f) =>
    f.category.toLowerCase().includes(category.toLowerCase())
  )
    .slice(0, 5)
    .map((f) => ({ id: f.id, label: f.question, action: 'faq' as const, value: f.id }))
}

export function getCommonFAQActions(): QuickAction[] {
  return FAQS.slice(0, 6).map((f) => ({
    id: f.id,
    label: f.question,
    action: 'faq' as const,
    value: f.id,
  }))
}

export function getActionsForFAQ(faq: FAQ): QuickAction[] {
  const actions: QuickAction[] = []

  if (faq.suggestedActions?.includes('book_appointment')) {
    actions.push({ id: `${faq.id}-book`, label: '📅 Book Appointment', action: 'book' })
  }
  if (faq.suggestedActions?.includes('call_us')) {
    actions.push({ id: `${faq.id}-call`, label: '📞 Call 347-997-0221', action: 'call' })
  }
  if (faq.suggestedActions?.includes('view_services')) {
    actions.push({ id: `${faq.id}-services`, label: '🏥 View Our Services', action: 'category', value: 'services' })
  }
  if (faq.suggestedActions?.includes('view_locations')) {
    actions.push({ id: `${faq.id}-locations`, label: '📍 Our Locations', action: 'contact' })
  }

  // Always ensure book is offered if not already
  if (!actions.find((a) => a.action === 'book')) {
    actions.push({ id: `${faq.id}-book-default`, label: '📅 Book Appointment', action: 'book' })
  }

  return actions.slice(0, 3)
}
