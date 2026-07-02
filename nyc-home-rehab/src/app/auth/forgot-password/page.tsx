'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import { Mail, ArrowLeft } from 'lucide-react'
import { forgotPasswordSchema, type ForgotPasswordFormValues } from '@/lib/validations/auth'
import { createClient } from '@/lib/supabase/client'
import LoadingSpinner from '@/components/shared/LoadingSpinner'

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false)
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({ resolver: zodResolver(forgotPasswordSchema) })

  const onSubmit = async (values: ForgotPasswordFormValues) => {
    setServerError('')
    const supabase = createClient()
    const { error } = await supabase.auth.resetPasswordForEmail(values.email, {
      redirectTo: `${window.location.origin}/auth/reset-password`,
    })
    if (error) {
      setServerError(error.message)
      return
    }
    setSent(true)
  }

  if (sent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted px-4 py-12">
        <div className="w-full max-w-md text-center">
          <div className="card">
            <div className="mb-4 inline-flex rounded-full bg-blue-100 p-4">
              <Mail className="h-8 w-8 text-accent-500" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-2">Check your inbox</h2>
            <p className="text-sm text-muted-foreground mb-2">
              We sent a password reset link to:
            </p>
            <p className="font-semibold text-foreground mb-6">{getValues('email')}</p>
            <Link href="/auth/login" className="inline-flex items-center gap-2 text-sm text-accent-500 hover:underline">
              <ArrowLeft className="h-4 w-4" /> Back to sign in
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-block mb-6">
            <span className="text-xl font-extrabold text-primary-500">NYC Home Rehab</span>
            <span className="block text-xs font-medium text-accent-500">PHYSICAL THERAPY</span>
          </Link>
          <h1 className="text-2xl font-bold text-foreground">Reset your password</h1>
          <p className="mt-1 text-sm text-muted-foreground">Enter your email and we&apos;ll send a reset link</p>
        </div>

        <div className="card">
          {serverError && (
            <div className="mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div>
              <label htmlFor="email" className="label">Email address</label>
              <input id="email" type="email" autoComplete="email" className="input" placeholder="you@example.com" {...register('email')} />
              {errors.email && <p className="error-message">{errors.email.message}</p>}
            </div>

            <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
              {isSubmitting ? <LoadingSpinner size="sm" /> : <><Mail className="h-4 w-4" />Send Reset Link</>}
            </button>
          </form>

          <p className="mt-6 text-center">
            <Link href="/auth/login" className="inline-flex items-center gap-2 text-sm text-accent-500 hover:underline">
              <ArrowLeft className="h-4 w-4" /> Back to sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
