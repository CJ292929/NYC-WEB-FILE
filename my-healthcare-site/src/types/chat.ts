export type SuggestedAction =
  | 'book_appointment'
  | 'view_services'
  | 'call_us'
  | 'view_insurance'
  | 'view_locations'
  | 'contact'

export interface FAQ {
  id: string
  category: string
  question: string
  answer: string
  keywords: string[]
  suggestedActions?: SuggestedAction[]
}

export type QuickActionType = 'book' | 'call' | 'faq' | 'category' | 'contact' | 'callback' | 'ask' | 'human' | 'label'

export interface QuickAction {
  id: string
  label: string
  action: QuickActionType
  value?: string
}

export interface ChatMessage {
  id: string
  type: 'user' | 'bot' | 'system'
  content: string
  timestamp: Date
  faqId?: string
  actions?: QuickAction[]
}

export interface LeadInfo {
  name?: string
  phone?: string
}

export interface ChatSession {
  sessionId: string
  startedAt: Date
  leadInfo: LeadInfo
  messages: ChatMessage[]
  ledToBooking: boolean
  messageCount: number
  status: 'active' | 'completed' | 'abandoned' | 'converted'
}

export type ChatIntent =
  | 'greeting'
  | 'question'
  | 'booking'
  | 'contact'
  | 'farewell'
  | 'unknown'

export interface ChatInteractionPayload {
  sessionId: string
  userName?: string
  userEmail?: string
  userPhone?: string
  questionAsked?: string
  faqMatched?: string
  intent?: string
  ledToBooking?: boolean
  bookingReference?: string
  messageCount?: number
  status?: string
}

export interface FAQMatch {
  faq: FAQ
  score: number
}
