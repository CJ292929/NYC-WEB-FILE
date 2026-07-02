import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import BookingConfirmedEmail from '@/emails/BookingConfirmed'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { reference, email, firstName, serviceName, preferredDate, preferredTime } = body

    if (!reference || !email) {
      return NextResponse.json({ success: false, message: 'Missing required fields' }, { status: 400 })
    }

    if (process.env.RESEND_API_KEY) {
      await resend.emails.send({
        from: 'NYC Home Rehab PT <noreply@nychomerehab.com>',
        to: email,
        subject: `Booking Received — ${reference}`,
        react: BookingConfirmedEmail({ firstName, reference, serviceName, preferredDate, preferredTime }),
      })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Booking email error:', error)
    return NextResponse.json({ success: false, message: 'Failed to send confirmation' }, { status: 500 })
  }
}
