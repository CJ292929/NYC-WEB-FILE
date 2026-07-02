import { ChatInteractionPayload } from '@/types/chat'

export async function syncChatToSheets(data: ChatInteractionPayload): Promise<boolean> {
  const url = process.env.GOOGLE_CHAT_SCRIPT_URL
  if (!url) {
    console.warn('GOOGLE_CHAT_SCRIPT_URL not set — skipping chat sheets sync')
    return false
  }

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 5000)

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId: data.sessionId,
        userName: data.userName || '',
        userEmail: data.userEmail || '',
        userPhone: data.userPhone || '',
        questionAsked: data.questionAsked || '',
        faqMatched: data.faqMatched || '',
        intent: data.intent || '',
        ledToBooking: data.ledToBooking ? 'Yes' : 'No',
        bookingReference: data.bookingReference || '',
        messageCount: data.messageCount || 1,
        status: data.status || 'active',
      }),
      signal: controller.signal,
    })

    clearTimeout(timeoutId)
    const result = await response.json()
    return result.status === 'success'
  } catch (error) {
    clearTimeout(timeoutId)
    console.error('Chat Sheets sync failed:', error)
    return false
  }
}
