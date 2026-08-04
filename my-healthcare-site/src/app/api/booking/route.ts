import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { INSURANCE_PROVIDERS } from '@/types/booking'
import { supabaseAdmin } from '@/lib/supabase/server'
import { syncToGoogleSheets, syncAppointmentToSheets } from '@/lib/googleSheets'

const bookingSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters').max(100),
  phone: z.string().min(10, 'Please enter a valid phone number').max(20),
  email: z.string().email('Please enter a valid email address'),
  dateOfBirth: z
    .string()
    .refine((val) => {
      const date = new Date(val)
      return !isNaN(date.getTime()) && date < new Date()
    }, 'Please enter a valid date of birth'),
  insuranceProvider: z.enum(INSURANCE_PROVIDERS as unknown as [string, ...string[]], {
    errorMap: () => ({ message: 'Please select a valid insurance provider' }),
  }),
  insuranceMemberId: z.string().min(3, 'Member ID must be at least 3 characters').max(50),
  reasonForPT: z
    .string()
    .min(10, 'Please provide at least 10 characters describing your reason')
    .max(1000),
  pageSource: z.string().optional(),
  otherInsurance: z.string().optional(),
  smsConsent: z.boolean().optional(),
})

export async function POST(request: NextRequest) {
  try {
    // STEP 1: Parse
    const body = await request.json()

    // STEP 2: Validate
    const result = bookingSchema.safeParse(body)
    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          message: 'Please fix the errors below',
          errors: result.error.flatten().fieldErrors,
        },
        { status: 400 }
      )
    }

    const { fullName, phone, email, dateOfBirth, insuranceProvider, insuranceMemberId, reasonForPT, pageSource, otherInsurance } =
      result.data

    // --- SMS consent metadata ---
    const smsConsent = result.data.smsConsent === true
    const smsConsentTimestamp = smsConsent ? new Date().toISOString() : null
    const smsConsentSource = 'booking-form'
    const smsConsentVersion = '2026-08-01'

    // STEP 3: Insert to Supabase bookings (primary — must succeed)
    const { data: record, error: insertError } = await supabaseAdmin
      .from('bookings')
      .insert({
        full_name: fullName,
        phone,
        email,
        date_of_birth: dateOfBirth,
        insurance_provider: insuranceProvider,
        insurance_member_id: insuranceMemberId,
        reason_for_pt: reasonForPT,
        ...(otherInsurance ? { other_insurance: otherInsurance } : {}),
        sms_consent: smsConsent,
        sms_consent_timestamp: smsConsentTimestamp,
        sms_consent_source: smsConsentSource,
        sms_consent_version: smsConsentVersion,
      })
      .select('*')
      .single()

    if (insertError || !record) {
      console.error('Supabase insert error:', insertError)
      return NextResponse.json(
        { success: false, message: 'Failed to save booking. Please try again.' },
        { status: 500 }
      )
    }

    const bookingRecord = {
      id: record.id,
      reference: record.reference,
      fullName,
      phone,
      email,
      dateOfBirth,
      insuranceProvider,
      insuranceMemberId,
      reasonForPT,
      otherInsurance,
      smsConsent,
      status: record.status,
      created_at: record.created_at,
      updated_at: record.updated_at,
    }

    const nameParts = fullName.trim().split(' ')
    const firstName = nameParts[0]
    const lastName  = nameParts.slice(1).join(' ') || ''
    const source    = pageSource || request.headers.get('referer') || ''

    // STEP 4: Await all secondary syncs in parallel before returning.
    // postToSheets has a 5s internal timeout so this never hangs indefinitely.
    // Promise.allSettled ensures a Sheets failure never blocks the success response.
    const [sheetsResult] = await Promise.allSettled([
      syncToGoogleSheets(bookingRecord),
      syncAppointmentToSheets({
        firstName,
        lastName,
        phone,
        email,
        insurance:      insuranceProvider,
        otherInsurance: otherInsurance || undefined,
        message:        reasonForPT,
        pageSource:     source,
        status:         'New Lead',
      }),
      supabaseAdmin
        .from('appointments')
        .insert({
          first_name:  firstName,
          last_name:   lastName,
          insurance:   insuranceProvider,
          message:     reasonForPT,
          page_source: source,
          status:      'New Lead',
        }),
    ])

    // Update synced_to_sheets flag (best-effort, fire-and-forget is fine here)
    if (sheetsResult.status === 'fulfilled' && sheetsResult.value) {
      supabaseAdmin
        .from('bookings')
        .update({ synced_to_sheets: true, sheets_sync_at: new Date().toISOString() })
        .eq('id', record.id)
        .then(() => {})
    }

    // STEP 5: Return success
    return NextResponse.json(
      {
        success: true,
        message: 'Booking submitted successfully',
        reference: record.reference,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Booking API error:', error)
    return NextResponse.json(
      { success: false, message: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}
