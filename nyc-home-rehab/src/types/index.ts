// =============================================================================
// DATABASE TABLE TYPES
// =============================================================================

export type UserRole = 'client' | 'admin'

export interface Profile {
  id: string
  created_at: string
  updated_at: string
  role: UserRole
  first_name: string
  last_name: string
  email: string
  phone: string | null
  date_of_birth: string | null
  gender: string | null
  address: string | null
  city: string | null
  state: string | null
  zip_code: string | null
  emergency_contact_name: string | null
  emergency_contact_phone: string | null
  emergency_contact_relationship: string | null
  avatar_url: string | null
  is_active: boolean
}

export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'rescheduled'
export type LocationType = 'clinic' | 'home_visit'
export type SessionType = 'initial' | 'follow_up' | 'discharge'
export type InsuranceStatus = 'pending' | 'verified' | 'rejected'

export interface Booking {
  id: string
  created_at: string
  updated_at: string
  client_id: string
  service_id: string
  reference: string
  location_type: LocationType
  preferred_date: string
  preferred_time: string
  session_type: SessionType
  primary_complaint: string | null
  pain_level: number | null
  medical_conditions: string[] | null
  current_medications: string | null
  referring_doctor: string | null
  treatment_goals: string | null
  client_notes: string | null
  admin_notes: string | null
  assigned_therapist: string | null
  confirmed_date: string | null
  confirmed_time: string | null
  cancellation_reason: string | null
  status: BookingStatus
  // Joined relations
  profiles?: Pick<Profile, 'first_name' | 'last_name' | 'email' | 'phone'>
  services?: Pick<Service, 'name' | 'slug' | 'duration_minutes' | 'icon'>
}

export interface InsuranceInfo {
  id: string
  profile_id: string
  created_at: string
  provider_name: string | null
  policy_number: string | null
  group_number: string | null
  subscriber_name: string | null
  subscriber_dob: string | null
  relationship: string
  is_verified: boolean
  verified_at: string | null
  copay_amount: number | null
  notes: string | null
  status: InsuranceStatus
}

export interface Service {
  id: string
  created_at: string
  name: string
  slug: string
  short_description: string | null
  full_description: string | null
  duration_minutes: number
  icon: string | null
  image_url: string | null
  is_active: boolean
  is_insurance_covered: boolean
  display_order: number
}

export interface InsuranceProvider {
  id: string
  name: string
  logo_url: string | null
  is_active: boolean
  display_order: number
}

export interface Testimonial {
  id: string
  created_at: string
  client_name: string
  review: string
  rating: number
  service: string | null
  is_active: boolean
  display_order: number
}

export interface ContactSubmission {
  id: string
  created_at: string
  name: string
  email: string
  phone: string | null
  message: string
  status: 'new' | 'read' | 'replied'
}

// =============================================================================
// BOOKING STORE FORM DATA
// =============================================================================

export interface BookingFormData {
  // Step 1
  selectedService: Service | null
  locationType: LocationType
  // Step 2
  personalInfo: {
    firstName: string
    lastName: string
    dateOfBirth: string
    gender: string
    email: string
    phone: string
    address: string
    city: string
    state: string
    zipCode: string
    emergencyContactName: string
    emergencyContactPhone: string
    emergencyContactRelationship: string
    primaryComplaint: string
    painLevel: number
    medicalConditions: string[]
    currentMedications: string
    referringDoctor: string
    treatmentGoals: string
  }
  // Step 3
  insuranceInfo: {
    hasInsurance: boolean
    providerName: string
    policyNumber: string
    groupNumber: string
    subscriberName: string
    subscriberDob: string
    relationship: string
  }
  // Step 4
  scheduleInfo: {
    preferredDate: string
    preferredTime: string
    clientNotes: string
  }
  // Meta
  currentStep: number
  isSubmitting: boolean
  submittedReference: string | null
}

// =============================================================================
// STATS
// =============================================================================

export interface AdminStats {
  totalBookings: number
  pendingBookings: number
  confirmedBookings: number
  completedBookings: number
  cancelledBookings: number
  totalClients: number
  todaysAppointments: number
  insurancePending: number
}

export interface ClientStats {
  upcoming: number
  completed: number
  pending: number
  cancelled: number
}

// =============================================================================
// API RESPONSE TYPES
// =============================================================================

export interface ApiSuccess<T = null> {
  success: true
  data: T
  message?: string
}

export interface ApiError {
  success: false
  message: string
  code?: string
}

export type ApiResponse<T = null> = ApiSuccess<T> | ApiError
