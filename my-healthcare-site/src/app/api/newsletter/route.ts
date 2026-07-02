import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabaseAdmin'
import { isValidEmail } from '@/lib/utils'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email } = body

    if (!email || !isValidEmail(email)) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid email address.' },
        { status: 400 }
      )
    }

    const normalizedEmail = email.trim().toLowerCase()

    // Check for existing subscriber
    const { data: existing } = await supabaseAdmin
      .from('newsletter_subscribers')
      .select('id, status')
      .eq('email', normalizedEmail)
      .single()

    if (existing) {
      if (existing.status === 'active') {
        return NextResponse.json({
          success: true,
          message: "You're already subscribed to our newsletter!",
        })
      }

      // Re-subscribe if previously unsubscribed
      const { error } = await supabaseAdmin
        .from('newsletter_subscribers')
        .update({ status: 'active' })
        .eq('id', existing.id)

      if (error) {
        console.error('Newsletter re-subscribe error:', error)
        return NextResponse.json(
          { success: false, message: 'Failed to subscribe. Please try again.' },
          { status: 500 }
        )
      }

      return NextResponse.json({
        success: true,
        message: "Welcome back! You've been re-subscribed to our newsletter.",
      })
    }

    // Insert new subscriber
    const { error } = await supabaseAdmin.from('newsletter_subscribers').insert({
      email: normalizedEmail,
      status: 'active',
    })

    if (error) {
      console.error('Newsletter insert error:', error)
      return NextResponse.json(
        { success: false, message: 'Failed to subscribe. Please try again.' },
        { status: 500 }
      )
    }

    // TODO: Send welcome email to subscriber

    return NextResponse.json({
      success: true,
      message: "Thank you for subscribing! You'll receive our latest health tips and updates.",
    })
  } catch (err) {
    console.error('Newsletter API error:', err)
    return NextResponse.json(
      { success: false, message: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    )
  }
}
