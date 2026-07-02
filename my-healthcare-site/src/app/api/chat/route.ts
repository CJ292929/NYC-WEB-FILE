import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { supabaseAdmin } from '@/lib/supabaseAdmin'
import { syncChatToSheets } from '@/lib/chatSync'

const chatSchema = z.object({
  sessionId: z.string().min(1),
  userName: z.string().optional(),
  userEmail: z.string().optional(),
  userPhone: z.string().optional(),
  questionAsked: z.string().optional(),
  faqMatched: z.string().optional(),
  intent: z.string().optional(),
  ledToBooking: z.boolean().optional(),
  bookingReference: z.string().optional(),
  messageCount: z.number().optional(),
  status: z.enum(['active', 'completed', 'abandoned', 'converted']).optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const result = chatSchema.safeParse(body)

    if (!result.success) {
      return NextResponse.json(
        { success: false, message: 'Invalid chat data', errors: result.error.flatten().fieldErrors },
        { status: 400 }
      )
    }

    const data = result.data

    // Check if session already exists
    const { data: existing } = await supabaseAdmin
      .from('chat_interactions')
      .select('id')
      .eq('session_id', data.sessionId)
      .maybeSingle()

    if (existing) {
      // Update existing session — only send defined fields
      const updates: Record<string, unknown> = {}
      if (data.userName) updates.user_name = data.userName
      if (data.userEmail) updates.user_email = data.userEmail
      if (data.userPhone) updates.user_phone = data.userPhone
      if (data.questionAsked) updates.question_asked = data.questionAsked
      if (data.faqMatched) updates.faq_matched = data.faqMatched
      if (data.intent) updates.intent = data.intent
      if (data.ledToBooking !== undefined) updates.led_to_booking = data.ledToBooking
      if (data.bookingReference) updates.booking_reference = data.bookingReference
      if (data.messageCount !== undefined) updates.message_count = data.messageCount
      if (data.status) updates.status = data.status

      if (Object.keys(updates).length > 0) {
        await supabaseAdmin
          .from('chat_interactions')
          .update(updates)
          .eq('session_id', data.sessionId)
      }
    } else {
      // Insert new session
      await supabaseAdmin.from('chat_interactions').insert({
        session_id: data.sessionId,
        user_name: data.userName,
        user_email: data.userEmail,
        user_phone: data.userPhone,
        question_asked: data.questionAsked,
        faq_matched: data.faqMatched,
        intent: data.intent,
        led_to_booking: data.ledToBooking ?? false,
        booking_reference: data.bookingReference,
        message_count: data.messageCount ?? 1,
        status: data.status ?? 'active',
      })
    }

    // Sync to Sheets when lead info or conversion captured
    const shouldSync = data.userName || data.userPhone || data.ledToBooking
    if (shouldSync) {
      syncChatToSheets(data).catch((err) => console.error('Chat sync error:', err))
    }

    return NextResponse.json({ success: true, sessionId: data.sessionId })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json({ success: false, message: 'Something went wrong.' }, { status: 500 })
  }
}
