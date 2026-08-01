import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabaseAdmin'
import { isValidEmail, isValidPhone } from '@/lib/utils'
import { ContactFormData } from '@/types'
import { syncContactToSheets } from '@/lib/googleSheets'

export async function POST(request: NextRequest) {
  try {
    const body: ContactFormData = await request.json()
    const { name, email, phone, message } = body
    const smsConsent = body.smsConsent === true

    // --- Validation ---
    if (!name || name.trim().length < 2) {
      return NextResponse.json(
        { success: false, message: 'Please enter your full name.' },
        { status: 400 }
      )
    }

    if (!email || !isValidEmail(email)) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid email address.' },
        { status: 400 }
      )
    }

    if (!phone || !isValidPhone(phone)) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid phone number.' },
        { status: 400 }
      )
    }

    if (!message || message.trim().length < 10) {
      return NextResponse.json(
        { success: false, message: 'Please enter a message (at least 10 characters).' },
        { status: 400 }
      )
    }

    // --- Sanitize ---
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      null

    // --- SMS consent metadata ---
    const smsConsentTimestamp = new Date().toISOString()
    const smsConsentSource = 'contact-form'
    const smsConsentVersion = '2026-08-01'

    // --- Save to Supabase ---
    const { error } = await supabaseAdmin.from('contact_submissions').insert({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      message: message.trim(),
      status: 'new',
      ip_address: ip,
      sms_consent: smsConsent,
      sms_consent_timestamp: smsConsentTimestamp,
      sms_consent_source: smsConsentSource,
      sms_consent_version: smsConsentVersion,
    })

    if (error) {
      console.error('Supabase insert error (contact):', error)
      return NextResponse.json(
        { success: false, message: 'Failed to save your message. Please try again.' },
        { status: 500 }
      )
    }

    // Fire-and-forget — does not block the response
    syncContactToSheets({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      message: message.trim(),
    })

    return NextResponse.json({
      success: true,
      message: 'Thank you! We received your message and will be in touch within 24 hours.',
    })
  } catch (err) {
    console.error('Contact API error:', err)
    return NextResponse.json(
      { success: false, message: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    )
  }
}
