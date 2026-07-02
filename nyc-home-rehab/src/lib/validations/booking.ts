import { z } from 'zod'

export const step1Schema = z.object({
  serviceId: z.string().uuid('Please select a service'),
  locationType: z.enum(['clinic', 'home_visit']),
})

export const step2Schema = z.object({
  firstName: z.string().min(1, 'First name is required').max(50),
  lastName: z.string().min(1, 'Last name is required').max(50),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  gender: z.string().min(1, 'Please select a gender'),
  email: z.string().email('Please enter a valid email address'),
  phone: z
    .string()
    .regex(/^\+?[\d\s\-().]{10,}$/, 'Please enter a valid phone number'),
  address: z.string().min(1, 'Address is required'),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(2, 'State is required'),
  zipCode: z.string().regex(/^\d{5}(-\d{4})?$/, 'Enter a valid ZIP code'),
  emergencyContactName: z.string().min(1, 'Emergency contact name is required'),
  emergencyContactPhone: z
    .string()
    .regex(/^\+?[\d\s\-().]{10,}$/, 'Enter a valid emergency contact phone'),
  emergencyContactRelationship: z.string().min(1, 'Relationship is required'),
  primaryComplaint: z.string().min(10, 'Please describe your primary complaint (min 10 characters)'),
  painLevel: z.number().int().min(1).max(10),
  medicalConditions: z.array(z.string()),
  currentMedications: z.string(),
  referringDoctor: z.string(),
  treatmentGoals: z.string(),
})

export const step3Schema = z.object({
  hasInsurance: z.boolean(),
  providerName: z.string(),
  policyNumber: z.string(),
  groupNumber: z.string(),
  subscriberName: z.string(),
  subscriberDob: z.string(),
  relationship: z.string(),
}).superRefine((data, ctx) => {
  if (data.hasInsurance) {
    if (!data.providerName) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Insurance provider is required', path: ['providerName'] })
    }
    if (!data.policyNumber) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Policy number is required', path: ['policyNumber'] })
    }
    if (!data.subscriberName) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Subscriber name is required', path: ['subscriberName'] })
    }
  }
})

export const step4Schema = z.object({
  preferredDate: z.string().min(1, 'Please select a preferred date'),
  preferredTime: z.string().min(1, 'Please select a preferred time'),
  clientNotes: z.string().max(500, 'Notes must be under 500 characters'),
})

export type Step1Values = z.infer<typeof step1Schema>
export type Step2Values = z.infer<typeof step2Schema>
export type Step3Values = z.infer<typeof step3Schema>
export type Step4Values = z.infer<typeof step4Schema>
