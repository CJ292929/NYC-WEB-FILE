'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, UserPlus } from 'lucide-react'
import { registerSchema, type RegisterFormValues } from '@/lib/validations/auth'
import { createClient } from '@/lib/supabase/client'
import LoadingSpinner from '@/components/shared/LoadingSpinner'

export default function RegisterPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [serverError, setServerError] = useState('')
  const [success, setSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({ resolver: zodResolver(registerSchema) })

  const onSubmit = async (values: RegisterFormValues) => {
    setServerError('')
    const supabase = createClient()
    const { error } = await supabase.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        data: {
          first_name: values.firstName,
          last_name: values.lastName,
          role: 'client',
        },
      },
    })

    if (error) {
      setServerError(error.message)
      return
    }

    // Update profile phone if provided
    if (values.phone) {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        await supabase.from('profiles').update({ phone: values.phone }).eq('id', user.id)
      }
    }

    setSuccess(true)
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted px-4 py-12">
        <div className="w-full max-w-md text-center">
          <div className="card">
            <div className="mb-4 inline-flex rounded-full bg-green-100 p-4">
              <UserPlus className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-2">Check your email</h2>
            <p className="text-sm text-muted-foreground mb-6">
              We sent a confirmation link to your email address. Click it to activate your account and then sign in.
            </p>
            <Link href="/auth/login" className="btn-primary inline-flex">
              Go to Sign In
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
          <h1 className="text-2xl font-bold text-foreground">Create your account</h1>
          <p className="mt-1 text-sm text-muted-foreground">Join the patient portal to book & manage your care</p>
        </div>

        <div className="card">
          {serverError && (
            <div className="mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="label">First name</label>
                <input id="firstName" className="input" placeholder="Jane" {...register('firstName')} />
                {errors.firstName && <p className="error-message">{errors.firstName.message}</p>}
              </div>
              <div>
                <label htmlFor="lastName" className="label">Last name</label>
                <input id="lastName" className="input" placeholder="Smith" {...register('lastName')} />
                {errors.lastName && <p className="error-message">{errors.lastName.message}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="email" className="label">Email address</label>
              <input id="email" type="email" autoComplete="email" className="input" placeholder="you@example.com" {...register('email')} />
              {errors.email && <p className="error-message">{errors.email.message}</p>}
            </div>

            <div>
              <label htmlFor="phone" className="label">Phone number <span className="text-muted-foreground">(optional)</span></label>
              <input id="phone" type="tel" className="input" placeholder="(347) 000-0000" {...register('phone')} />
              {errors.phone && <p className="error-message">{errors.phone.message}</p>}
            </div>

            <div>
              <label htmlFor="password" className="label">Password</label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  className="input pr-10"
                  placeholder="Min 8 chars, 1 uppercase, 1 number"
                  {...register('password')}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground" aria-label="Toggle password">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="error-message">{errors.password.message}</p>}
            </div>

            <div>
              <label htmlFor="confirmPassword" className="label">Confirm password</label>
              <input id="confirmPassword" type={showPassword ? 'text' : 'password'} autoComplete="new-password" className="input" placeholder="••••••••" {...register('confirmPassword')} />
              {errors.confirmPassword && <p className="error-message">{errors.confirmPassword.message}</p>}
            </div>

            <div className="flex items-start gap-2 pt-1">
              <input id="agreeToTerms" type="checkbox" className="mt-0.5 h-4 w-4 rounded border-border accent-accent-500" {...register('agreeToTerms')} />
              <label htmlFor="agreeToTerms" className="text-xs text-muted-foreground">
                I agree to the{' '}
                <Link href="/terms" className="text-accent-500 hover:underline">Terms of Service</Link>
                {' '}and{' '}
                <Link href="/privacy" className="text-accent-500 hover:underline">Privacy Policy</Link>
              </label>
            </div>
            {errors.agreeToTerms && <p className="error-message">{errors.agreeToTerms.message}</p>}

            <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
              {isSubmitting ? <LoadingSpinner size="sm" /> : <><UserPlus className="h-4 w-4" />Create Account</>}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link href="/auth/login" className="font-medium text-accent-500 hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
