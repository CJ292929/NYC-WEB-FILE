'use client'

import { useState } from 'react'
import { ContactFormData, ApiResponse } from '@/types'

interface UseContactReturn {
  submit: (data: ContactFormData) => Promise<boolean>
  isLoading: boolean
  isSuccess: boolean
  isError: boolean
  errorMessage: string
  reset: () => void
}

export function useContact(): UseContactReturn {
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [isError, setIsError] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const submit = async (data: ContactFormData): Promise<boolean> => {
    setIsLoading(true)
    setIsError(false)
    setErrorMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const result: ApiResponse = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Failed to send message')
      }

      setIsSuccess(true)
      return true
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      setIsError(true)
      setErrorMessage(message)
      return false
    } finally {
      setIsLoading(false)
    }
  }

  const reset = () => {
    setIsLoading(false)
    setIsSuccess(false)
    setIsError(false)
    setErrorMessage('')
  }

  return { submit, isLoading, isSuccess, isError, errorMessage, reset }
}
