import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, phone, message } = body

    if (!name || !email || !message) {
      return NextResponse.json({ success: false, message: 'Name, email, and message are required.' }, { status: 400 })
    }

    const supabase = createAdminClient()
    const { error } = await supabase.from('contact_submissions').insert({ name, email, phone: phone || null, message })

    if (error) throw error

    return NextResponse.json({ success: true, message: 'Message received. We will be in touch soon.' })
  } catch (error) {
    console.error('Contact API error:', error)
    return NextResponse.json({ success: false, message: 'Failed to submit. Please try again.' }, { status: 500 })
  }
}
