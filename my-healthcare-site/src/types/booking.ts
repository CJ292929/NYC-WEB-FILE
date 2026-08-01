export interface BookingFormData {
  fullName: string
  phone: string
  email: string
  dateOfBirth: string
  insuranceProvider: string
  insuranceMemberId: string
  reasonForPT: string
  otherInsurance?: string
  smsConsent: boolean
}

export type BookingStatus = 'new' | 'contacted' | 'scheduled' | 'completed' | 'cancelled'

export interface BookingRecord extends BookingFormData {
  id: string
  reference: string
  status: BookingStatus
  created_at: string
  updated_at: string
}

export const INSURANCE_PROVIDERS = [
  'Cigna',
  'Aetna',
  'Blue Cross Blue Shield',
  'NO FAULT NY PIP',
  'Oxford Health Insurance',
  'NYCE PPO Plan',
  'Meritain Health',
  'Traditional Medicare (Part B)',
  'Kaiser Permanente',
  'Humana',
  'Global Excel Management',
  'Empire NYSHIP',
  'EmblemHealth/GHI/HIP',
  'UnitedHealthcare',
  'UMR',
  'Others (Please Specify)',
] as const

export type InsuranceProvider = (typeof INSURANCE_PROVIDERS)[number]

export interface ApiResponse {
  success: boolean
  message: string
  reference?: string
  errors?: Record<string, string[]>
}
