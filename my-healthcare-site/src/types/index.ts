// =============================================================================
// SUPABASE TABLE TYPES
// =============================================================================

export interface ContactSubmission {
  id: string
  created_at: string
  name: string
  email: string
  phone: string
  message: string
  status: 'new' | 'read' | 'replied'
  ip_address: string | null
}

export interface NewsletterSubscriber {
  id: string
  created_at: string
  email: string
  status: 'active' | 'unsubscribed'
}

export interface Service {
  id: string
  created_at: string
  title: string
  description: string
  icon: string
  image_url: string | null
  is_active: boolean
  display_order: number
}

export interface Testimonial {
  id: string
  created_at: string
  patient_name: string
  review: string
  rating: number
  service_type: string
  is_active: boolean
  display_order: number
}

// =============================================================================
// FORM TYPES
// =============================================================================

export interface ContactFormData {
  name: string
  email: string
  phone: string
  message: string
  smsConsent: boolean
}

export interface NewsletterFormData {
  email: string
}

// =============================================================================
// API RESPONSE TYPES
// =============================================================================

export interface ApiResponse<T = null> {
  success: boolean
  message: string
  data?: T
  error?: string
}

// =============================================================================
// COMPONENT PROP TYPES
// =============================================================================

export interface NavLink {
  label: string
  href: string
}

export interface StatItem {
  value: string
  label: string
  suffix?: string
}

export interface WhyChooseItem {
  icon: string
  title: string
  description: string
}
