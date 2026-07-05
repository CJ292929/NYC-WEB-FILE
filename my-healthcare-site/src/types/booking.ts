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
  'Aetna',
  'Blue Cross Blue Shield (BCBS)',
  'Cigna',
  'EmblemHealth',
  'Empire BlueCross BlueShield',
  'Fidelis Care',
  'Healthfirst',
  'Humana',
  'MagnaCare',
  'Medicaid',
  'Medicare',
  'MetroPlus Health',
  'Molina Healthcare',
  'Multiplan',
  'No-Fault Insurance',
  'Oscar Health',
  'Oxford Health Plans',
  'UHC Community Plan',
  'UnitedHealthcare',
  'A UnitedHealthcare Company (UMR)',
  'Veterans Affairs (VA)',
  'WellCare',
  "Workers' Compensation",
  'Self Pay',
  'Other',
] as const

export type InsuranceProvider = (typeof INSURANCE_PROVIDERS)[number]

export interface ApiResponse {
  success: boolean
  message: string
  reference?: string
  errors?: Record<string, string[]>
}
