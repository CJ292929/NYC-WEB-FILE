'use client'

import { useState, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { useRouter } from 'next/navigation'
import type { ElementType } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import {
  X, User, Calendar, Shield, FileText,
  CreditCard, ChevronRight, Check, Loader2,
  ArrowLeft, Lock, Clock, CheckCircle2, Phone, Mail,
} from 'lucide-react'
import toast from 'react-hot-toast'
import type { BookingFormData } from '@/types/booking'
import { InsuranceCombobox } from '@/components/InsuranceCombobox'
import { trackCompleteRegistration } from '@/lib/metaPixel'

// ─── Zod schema — mirrors BookingForm.tsx ────────────────────────────────────

const schema = z.object({
  fullName:          z.string().min(2, 'Full name must be at least 2 characters').max(100),
  phone:             z.string().min(10, 'Please enter a valid phone number').max(20),
  email:             z.string().email('Please enter a valid email address'),
  dateOfBirth:       z.string().refine((val) => {
    const d = new Date(val)
    return !isNaN(d.getTime()) && d < new Date()
  }, 'Please enter a valid date of birth'),
  insuranceProvider: z.string().min(1, 'Please select your insurance provider'),
  insuranceMemberId: z.string().min(3, 'Member ID must be at least 3 characters').max(50),
  reasonForPT:       z.string().min(10, 'Please provide at least 10 characters').max(1000),
  otherInsurance:    z.string().optional(),
  smsConsent:        z.boolean().refine((val) => val === true, {
    message: 'Please confirm SMS consent to continue.',
  }),
}).superRefine((data, ctx) => {
  if (data.insuranceProvider === 'Others (Please Specify)' && !data.otherInsurance?.trim()) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'Please specify your insurance provider.',
      path: ['otherInsurance'],
    })
  }
})

// ─── Step configuration ───────────────────────────────────────────────────────

const STEP_FIELDS: Record<number, (keyof BookingFormData)[]> = {
  1: ['fullName', 'phone', 'email', 'dateOfBirth'],
  2: ['insuranceProvider', 'insuranceMemberId', 'otherInsurance'],
  3: ['reasonForPT', 'smsConsent'],
}

const STEP_TITLES = ["Let's get to know you", 'Insurance & coverage', 'Tell us your needs']
const STEP_LABELS = ['Personal Info', 'Coverage', 'Your Needs']

// ─── Component ────────────────────────────────────────────────────────────────

interface BookingModalProps {
  isOpen:  boolean
  onClose: () => void
  // pre-fills the "Reason for Visit" field with context (e.g. a service or provider name)
  defaultReason?: string
}

export default function BookingModal({ isOpen, onClose, defaultReason }: BookingModalProps) {
  const router = useRouter()
  const [step,         setStep]         = useState(1)
  const [isSuccess,    setIsSuccess]    = useState(false)
  const [reference,    setReference]    = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const today = new Date().toISOString().split('T')[0]

  const { register, handleSubmit, trigger, control, watch, setValue, formState: { errors } } = useForm<BookingFormData>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: { smsConsent: false },
  })

  const watchedInsurance = watch('insuranceProvider')
  const showOtherInsurance = watchedInsurance === 'Others (Please Specify)'

  useEffect(() => {
    if (!showOtherInsurance) {
      setValue('otherInsurance', '', { shouldValidate: false })
    }
  }, [showOtherInsurance, setValue])

  useEffect(() => {
    if (isOpen && defaultReason) {
      setValue('reasonForPT', defaultReason, { shouldValidate: false })
    }
  }, [isOpen, defaultReason, setValue])

  // Escape key + scroll lock
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') handleClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleClose = useCallback(() => {
    onClose()
    setTimeout(() => { setStep(1); setIsSuccess(false); setReference('') }, 300)
  }, [onClose])

  const handleNext = async () => {
    const valid = await trigger(STEP_FIELDS[step])
    if (valid) setStep((s) => s + 1)
  }

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true)
    try {
      const res  = await fetch('/api/booking', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ ...data, pageSource: window.location.href }),
      })
      const json = await res.json()
      if (json.success) {
        toast.success('Booking received!', { duration: 4000, icon: '✓' })
        trackCompleteRegistration()
        setReference(json.reference)
        setIsSuccess(true)
        router.push('/thank-you')
      } else {
        toast.error(json.message || 'Something went wrong. Please try again.')
      }
    } catch {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen || typeof document === 'undefined') return null

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
      onClick={!isSuccess ? handleClose : undefined}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 20 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl h-[90vh] max-h-[720px] bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-5"
      >

        {/* ═══ LEFT VISUAL PANEL (desktop only) ═══════════════════════════════ */}
        <div className="hidden lg:flex lg:flex-col lg:col-span-2 relative overflow-hidden bg-primary-900">

          {/* Gradient base */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700" />

          {/* Decorative glows */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-accent-500/25 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-500/15 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

          {/* Cross pattern texture */}
          <div
            className="absolute inset-0 opacity-[0.08] pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />

          {/* Content — 3-section justify-between layout */}
          <div className="relative z-10 flex-1 flex flex-col justify-between p-10 text-white">

            {/* TOP: Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/10">
                <Image
                  src="/images/logo.png"
                  width={30}
                  height={30}
                  alt="NYC Home Rehab"
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-bold text-base leading-none">NYC Home Rehab</p>
                <p className="text-[10px] text-accent-400 uppercase tracking-widest mt-0.5 font-semibold">
                  Physical Therapy
                </p>
              </div>
            </div>

            {/* MIDDLE: Bigger, more impactful headline */}
            <div>
              <h2 className="text-4xl font-bold mb-4">
                Start Your<br />
                <span className="text-accent-400">Recovery Journey</span>
              </h2>
              <p className="text-white/75 text-sm leading-relaxed max-w-xs">
                Expert physical therapy delivered to your home across Manhattan, Brooklyn, and Queens.
              </p>
            </div>

            {/* BOTTOM: Trust badges — more prominent */}
            <div className="space-y-4">
              {[
                { Icon: Shield,       title: 'Meet our care team', sub: 'Credentials on each profile' },
                { Icon: Clock,        title: '24hr Response',          sub: 'Fast appointment confirmation' },
                { Icon: CheckCircle2, title: 'Insurance Accepted',     sub: '20+ major providers' },
              ].map(({ Icon, title, sub }) => (
                <div key={title} className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-accent-500/15 flex items-center justify-center flex-shrink-0 border border-accent-500/20">
                    <Icon size={18} className="text-accent-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-sm leading-tight">{title}</p>
                    <p className="text-xs text-white/60 mt-0.5">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ═══ RIGHT FORM PANEL ════════════════════════════════════════════════ */}
        {/* h-full + overflow-hidden locks the panel; only the middle content scrolls */}
        <div className="lg:col-span-3 flex flex-col h-full overflow-hidden">

          {isSuccess ? (
            /* ── Compact inline success screen ──────────────────────────────── */
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-col items-center justify-center px-8 py-6 text-center relative"
            >
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                aria-label="Close modal"
              >
                <X size={18} className="text-gray-600" />
              </button>

              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className="w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center mb-5 shadow-xl shadow-green-500/30"
              >
                <Check size={40} className="text-white" strokeWidth={3} />
              </motion.div>

              <h2 className="text-2xl font-bold text-primary-600 mb-2">
                You&rsquo;re All Set!
              </h2>
              <p className="text-gray-500 text-sm mb-5 max-w-xs">
                We&rsquo;ve received your request. Our team will contact you within{' '}
                <span className="font-semibold text-primary-600">24 hours</span>.
              </p>

              <div className="w-full max-w-sm bg-blue-50 border border-blue-100 rounded-xl p-4 mb-5">
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">
                  Reference Number
                </p>
                <p className="text-xl font-bold text-primary-600 font-mono tracking-wide">
                  {reference}
                </p>
              </div>

              <div className="max-w-sm mb-6">
                <p className="text-sm font-semibold text-primary-600 mb-1">
                  Thank you for choosing NYC Home Rehab
                </p>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Our team is reviewing your information. A confirmation will be sent shortly.
                </p>
              </div>

              <div className="flex gap-3 w-full max-w-sm">
                <button
                  onClick={handleClose}
                  className="flex-1 py-2.5 px-5 bg-primary-600 text-white rounded-xl font-semibold text-sm hover:bg-primary-500 transition-colors"
                >
                  Done
                </button>
                <a
                  href="tel:3479970221"
                  className="flex-1 py-2.5 px-5 border-2 border-primary-600 text-primary-600 rounded-xl font-semibold text-sm hover:bg-primary-600 hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  <Phone size={14} />
                  Call Us
                </a>
              </div>
            </motion.div>
          ) : (
            <>
              {/* ── HEADER — fixed, never scrolls ────────────────────────────── */}
              <div className="flex-shrink-0 px-7 pt-5 pb-4 border-b border-gray-100 bg-white">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-[10px] font-bold text-accent-700 uppercase tracking-widest mb-0.5">
                      Step {step} of 3
                    </p>
                    <h2
                      id="modal-title"
                      className="text-xl font-bold text-primary-600 leading-snug"
                    >
                      {STEP_TITLES[step - 1]}
                    </h2>
                  </div>
                  <button
                    onClick={handleClose}
                    className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors flex-shrink-0 ml-4 mt-0.5"
                    aria-label="Close modal"
                  >
                    <X size={18} className="text-gray-600" />
                  </button>
                </div>

                {/* Progress segments */}
                <div className="flex gap-2 mb-2" aria-hidden>
                  {[1, 2, 3].map((s) => (
                    <div key={s} className="flex-1 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                      <motion.div
                        animate={{ width: step >= s ? '100%' : '0%' }}
                        transition={{ duration: 0.4, ease: 'easeOut' }}
                        className="h-full bg-accent-500 rounded-full"
                      />
                    </div>
                  ))}
                </div>

                {/* Step labels */}
                <div className="flex justify-between">
                  {STEP_LABELS.map((label, i) => (
                    <span
                      key={label}
                      className={`text-[10px] font-semibold transition-colors duration-300 ${
                        step >= i + 1 ? 'text-primary-600' : 'text-gray-400'
                      }`}
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </div>

              {/* ── FORM — flex column so footer is always pinned ────────────── */}
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex-1 min-h-0 flex flex-col overflow-hidden"
                noValidate
              >
                {/* SCROLLABLE MIDDLE — only this region ever scrolls */}
                <div className="flex-1 min-h-0 overflow-y-auto booking-scroll px-7 py-5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                      className="space-y-4"
                    >

                      {/* STEP 1 — Personal Info */}
                      {step === 1 && (
                        <>
                          <FormField label="Full Name" id="fullName" error={errors.fullName?.message} icon={User}>
                            <input
                              id="fullName"
                              type="text"
                              placeholder="John Smith"
                              {...register('fullName')}
                              className={styledInput(!!errors.fullName)}
                              aria-required="true"
                              aria-invalid={!!errors.fullName}
                            />
                          </FormField>

                          <FormField label="Phone Number" id="phone" error={errors.phone?.message} icon={Phone}>
                            <input
                              id="phone"
                              type="tel"
                              placeholder="(555) 123-4567"
                              {...register('phone')}
                              className={styledInput(!!errors.phone)}
                              aria-required="true"
                              aria-invalid={!!errors.phone}
                            />
                          </FormField>

                          <p className="text-xs text-gray-500 leading-relaxed">
                            By providing a telephone number and submitting the form, you are consenting to be contacted by SMS text message and agreeing to our{' '}
                            <Link href="/privacy-policy" className="text-primary-600 underline hover:text-accent-500 transition-colors">
                              Privacy Policy
                            </Link>
                            . Message frequency may vary. Message and data rates may apply. Reply STOP to opt out of further messaging. Reply HELP for more information.
                          </p>

                          <FormField label="Email Address" id="email" error={errors.email?.message} icon={Mail}>
                            <input
                              id="email"
                              type="email"
                              placeholder="you@example.com"
                              {...register('email')}
                              className={styledInput(!!errors.email)}
                              aria-required="true"
                              aria-invalid={!!errors.email}
                            />
                          </FormField>

                          <FormField label="Date of Birth" id="dateOfBirth" error={errors.dateOfBirth?.message} icon={Calendar}>
                            <input
                              id="dateOfBirth"
                              type="date"
                              max={today}
                              {...register('dateOfBirth')}
                              className={styledInput(!!errors.dateOfBirth)}
                              aria-required="true"
                              aria-invalid={!!errors.dateOfBirth}
                            />
                          </FormField>
                        </>
                      )}

                      {/* STEP 2 — Insurance */}
                      {step === 2 && (
                        <>
                          <FormField label="Insurance Provider" id="insuranceProvider" error={errors.insuranceProvider?.message} icon={Shield}>
                            <Controller
                              name="insuranceProvider"
                              control={control}
                              render={({ field }) => (
                                <InsuranceCombobox
                                  value={field.value || ''}
                                  onChange={field.onChange}
                                  onBlur={field.onBlur}
                                  hasError={!!errors.insuranceProvider}
                                  inputClassName={styledInput(!!errors.insuranceProvider)}
                                />
                              )}
                            />
                          </FormField>

                          {showOtherInsurance && (
                            <FormField label="Other Insurance Provider" id="otherInsurance" error={errors.otherInsurance?.message} icon={Shield}>
                              <input
                                id="otherInsurance"
                                type="text"
                                placeholder="Please type the name of your insurance provider"
                                {...register('otherInsurance')}
                                className={styledInput(!!errors.otherInsurance)}
                                aria-required="true"
                                aria-invalid={!!errors.otherInsurance}
                              />
                            </FormField>
                          )}

                          <FormField label="Insurance Member ID" id="insuranceMemberId" error={errors.insuranceMemberId?.message} icon={CreditCard}>
                            <input
                              id="insuranceMemberId"
                              type="text"
                              placeholder="Your member ID number"
                              {...register('insuranceMemberId')}
                              className={styledInput(!!errors.insuranceMemberId)}
                              aria-required="true"
                              aria-invalid={!!errors.insuranceMemberId}
                            />
                          </FormField>
                        </>
                      )}

                      {/* STEP 3 — Reason for PT */}
                      {step === 3 && (
                        <>
                          <p className="text-sm text-gray-500 leading-relaxed">
                            Help us prepare by describing your condition or what you&rsquo;d like to work on.
                          </p>
                          <FormField label="Reason for Physical Therapy" id="reasonForPT" error={errors.reasonForPT?.message} icon={FileText}>
                            <textarea
                              id="reasonForPT"
                              rows={5}
                              placeholder="e.g. post-surgical recovery, chronic back pain, stroke rehabilitation, balance issues..."
                              {...register('reasonForPT')}
                              className={`${styledInput(!!errors.reasonForPT)} resize-none`}
                              aria-required="true"
                              aria-invalid={!!errors.reasonForPT}
                            />
                          </FormField>

                          <div className="flex items-start gap-3 pt-1">
                            <input
                              id="smsConsent"
                              type="checkbox"
                              {...register('smsConsent')}
                              className="mt-1 w-4 h-4 flex-shrink-0 rounded border-gray-300 text-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-400"
                              aria-required="true"
                              aria-invalid={!!errors.smsConsent}
                            />
                            <label htmlFor="smsConsent" className="text-xs text-gray-500 leading-relaxed">
                              I agree to receive SMS text messages from NYC HOME REHAB Physical Therapy
                              regarding my inquiry, appointment scheduling, reminders, and
                              service-related updates. Message frequency may vary. Message and data
                              rates may apply. Reply STOP to opt out and HELP for help. Consent is not
                              a condition of receiving services. View our{' '}
                              <Link href="/privacy-policy" className="text-primary-600 underline hover:text-accent-500 transition-colors">
                                Privacy Policy
                              </Link>{' '}
                              and{' '}
                              <Link href="/terms-and-conditions" className="text-primary-600 underline hover:text-accent-500 transition-colors">
                                Terms and Conditions
                              </Link>
                              .
                            </label>
                          </div>
                          {errors.smsConsent && (
                            <p className="text-xs text-red-500" role="alert">{errors.smsConsent.message}</p>
                          )}
                        </>
                      )}

                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* FOOTER — fixed, never moves regardless of content height */}
                <div className="flex-shrink-0 border-t border-gray-100 px-7 py-4 bg-white">
                  <div className="flex items-center justify-between gap-4">

                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={() => setStep((s) => s - 1)}
                        className="flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-primary-600 hover:bg-gray-100 rounded-xl transition-colors"
                      >
                        <ArrowLeft size={15} />
                        Back
                      </button>
                    ) : (
                      <div />
                    )}

                    <span className="hidden sm:flex items-center gap-1.5 text-[11px] text-gray-400">
                      <Lock size={11} />
                      HIPAA-compliant &amp; secure
                    </span>

                    {step < 3 ? (
                      <button
                        type="button"
                        onClick={handleNext}
                        className="group flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-white text-sm font-semibold px-6 py-2.5 rounded-xl shadow-lg shadow-primary-600/20 hover:shadow-xl hover:scale-[1.03] transition-all duration-200"
                      >
                        Continue
                        <ChevronRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-primary-900 text-sm font-bold px-6 py-2.5 rounded-xl shadow-lg shadow-accent-500/25 hover:shadow-xl hover:scale-[1.03] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-200"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 size={15} className="animate-spin" aria-hidden />
                            Submitting…
                          </>
                        ) : (
                          <>
                            Book Appointment
                            <Check size={15} />
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </form>
            </>
          )}
        </div>
      </motion.div>
    </div>,
    document.body
  )
}

// ─── Shared helpers ───────────────────────────────────────────────────────────

function styledInput(hasError: boolean) {
  return [
    'w-full pl-11 pr-4 py-3 rounded-xl border-2 text-sm text-gray-800 placeholder-gray-400 outline-none transition-all duration-200',
    hasError
      ? 'border-red-400 bg-red-50/40 focus:border-red-500'
      : 'border-gray-200 bg-white focus:border-accent-500 focus:shadow-[0_0_0_4px_rgba(229,181,63,0.10)]',
  ].join(' ')
}

interface FormFieldProps {
  label:    string
  id:       string
  error?:   string
  icon:     ElementType
  children: React.ReactNode
}

function FormField({ label, id, error, icon: Icon, children }: FormFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-primary-600 mb-2">
        {label} <span className="text-red-500" aria-hidden>*</span>
      </label>
      <div className="relative">
        <div className="absolute left-3.5 top-3.5 text-gray-400 pointer-events-none">
          <Icon size={16} />
        </div>
        {children}
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="mt-1.5 text-xs text-red-500"
            role="alert"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
