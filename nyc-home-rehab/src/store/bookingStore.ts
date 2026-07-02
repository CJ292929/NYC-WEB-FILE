import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { BookingFormData, Service, LocationType } from '@/types'

interface BookingStore extends BookingFormData {
  setSelectedService: (service: Service) => void
  setLocationType: (type: LocationType) => void
  setPersonalInfo: (info: Partial<BookingFormData['personalInfo']>) => void
  setInsuranceInfo: (info: Partial<BookingFormData['insuranceInfo']>) => void
  setScheduleInfo: (info: Partial<BookingFormData['scheduleInfo']>) => void
  setCurrentStep: (step: number) => void
  setIsSubmitting: (val: boolean) => void
  setSubmittedReference: (ref: string) => void
  reset: () => void
}

const INITIAL_PERSONAL_INFO: BookingFormData['personalInfo'] = {
  firstName: '',
  lastName: '',
  dateOfBirth: '',
  gender: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: 'NY',
  zipCode: '',
  emergencyContactName: '',
  emergencyContactPhone: '',
  emergencyContactRelationship: '',
  primaryComplaint: '',
  painLevel: 5,
  medicalConditions: [],
  currentMedications: '',
  referringDoctor: '',
  treatmentGoals: '',
}

const INITIAL_INSURANCE_INFO: BookingFormData['insuranceInfo'] = {
  hasInsurance: true,
  providerName: '',
  policyNumber: '',
  groupNumber: '',
  subscriberName: '',
  subscriberDob: '',
  relationship: 'self',
}

const INITIAL_SCHEDULE_INFO: BookingFormData['scheduleInfo'] = {
  preferredDate: '',
  preferredTime: '',
  clientNotes: '',
}

const INITIAL_STATE: BookingFormData = {
  selectedService: null,
  locationType: 'clinic',
  personalInfo: INITIAL_PERSONAL_INFO,
  insuranceInfo: INITIAL_INSURANCE_INFO,
  scheduleInfo: INITIAL_SCHEDULE_INFO,
  currentStep: 1,
  isSubmitting: false,
  submittedReference: null,
}

export const useBookingStore = create<BookingStore>()(
  persist(
    (set) => ({
      ...INITIAL_STATE,

      setSelectedService: (service) => set({ selectedService: service }),
      setLocationType: (type) => set({ locationType: type }),

      setPersonalInfo: (info) =>
        set((state) => ({
          personalInfo: { ...state.personalInfo, ...info },
        })),

      setInsuranceInfo: (info) =>
        set((state) => ({
          insuranceInfo: { ...state.insuranceInfo, ...info },
        })),

      setScheduleInfo: (info) =>
        set((state) => ({
          scheduleInfo: { ...state.scheduleInfo, ...info },
        })),

      setCurrentStep: (step) => set({ currentStep: step }),
      setIsSubmitting: (val) => set({ isSubmitting: val }),
      setSubmittedReference: (ref) => set({ submittedReference: ref }),

      reset: () => set(INITIAL_STATE),
    }),
    {
      name: 'nyc-rehab-booking',
      partialize: (state) => ({
        selectedService: state.selectedService,
        locationType: state.locationType,
        personalInfo: state.personalInfo,
        insuranceInfo: state.insuranceInfo,
        scheduleInfo: state.scheduleInfo,
        currentStep: state.currentStep,
      }),
    }
  )
)
