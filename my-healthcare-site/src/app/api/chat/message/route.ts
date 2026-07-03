import { NextRequest, NextResponse } from 'next/server'
import { searchKnowledge } from '@/lib/knowledgeEngine'

interface HistoryMessage {
  role: 'user' | 'bot'
  content: string
}

interface RequestBody {
  message: string
  history?: HistoryMessage[]
}

export async function POST(req: NextRequest) {
  try {
    const body: RequestBody = await req.json()
    const { message, history = [] } = body

    if (!message?.trim()) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    const result = searchKnowledge(message.trim(), history)

    return NextResponse.json({
      content: result.content,
      confidence: result.confidence,
      actions: [
        {
          id: 'response-book',
          label: '📅 Book an Appointment Now',
          action: 'book',
        },
      ],
    })
  } catch (err) {
    console.error('Chat message error:', err)
    return NextResponse.json(
      {
        content:
          "I'm having trouble right now. Please call us at 347-997-0221 or email info@nychomerehab.com.",
        confidence: 0,
        actions: [
          { id: 'err-call', label: '📞 Call 347-997-0221', action: 'call' },
          { id: 'err-book', label: '📅 Book an Appointment Now', action: 'book' },
        ],
      },
      { status: 200 }
    )
  }
}
