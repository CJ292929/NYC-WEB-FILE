export interface BookingFormData {
  fullName: string
  dateOfBirth: string
  insuranceProvider: string
  insuranceMemberId: string
  reasonForPT: string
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
  'AARP Medicare Advantage',
  'AARP Medicare Supplement',
  'Aetna',
  'Aetna International',
  'American Transit Insurance Company',
  'Cigna Healthcare',
  'EmblemHealth',
  'EmblemHealth GHI Senior',
  'Empire NYSHIP (UnitedHealthcare)',
  'GEICO (NY PIP)',
  'Global Excel Management',
  'Humana',
  'Kaiser Permanente',
  'Medicare Queens',
  'Meritain Health',
  'NYCE PPO Plan',
  'NY Empire BCBS',
  'Oxford Health Insurance',
  'Progressive No Fault',
  'UnitedHealthcare',
  'UnitedHealthcare Medicare Solutions',
  'Other / Not Listed',
  'Self Pay',
] as const

export type InsuranceProvider = (typeof INSURANCE_PROVIDERS)[number]

export interface ApiResponse {
  success: boolean
  message: string
  reference?: string
  errors?: Record<string, string[]>
}
