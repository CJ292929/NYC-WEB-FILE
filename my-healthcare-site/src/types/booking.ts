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
  'Cigna',
  'American Transit',
  'Medicare Supplement',
  'Aetna',
  'Medicare Advantage',
  'Aetna International',
  'NY Empire BCBS',
  'Progressive No-Fault',
  'Oxford Health Insurance',
  'NYCE PPO Plan',
  'Meritain Health',
  'Medicare QMB',
  'Kaiser Permanente',
  'Humana',
  'Global Excel',
  'NY PIP',
  'Empire NYSHIP',
  'EmblemHealth GHI Health',
  'EmblemHealth Senior',
  'UnitedHealthcare',
  'A UnitedHealthcare Company (UMR)',
] as const

export type InsuranceProvider = (typeof INSURANCE_PROVIDERS)[number]

export interface ApiResponse {
  success: boolean
  message: string
  reference?: string
  errors?: Record<string, string[]>
}
