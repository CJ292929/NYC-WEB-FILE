import { BookingRecord } from '@/types/booking'

interface ContactRecord {
  name: string
  email: string
  phone: string
  message: string
}

function getScriptUrl(): string | null {
  const url = process.env.GOOGLE_SCRIPT_URL
  if (!url) {
    console.warn('GOOGLE_SCRIPT_URL not set — skipping Sheets sync')
    return null
  }
  return url
}

async function postToSheets(payload: object): Promise<boolean> {
  const url = getScriptUrl()
  if (!url) return false

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 5000)

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(payload),
      signal: controller.signal,
      redirect: 'follow',
    })
    clearTimeout(timeoutId)
    const result = await response.json()
    return result.status === 'success'
  } catch (error) {
    clearTimeout(timeoutId)
    console.error('Google Sheets sync failed:', error)
    return false
  }
}

export async function syncContactToSheets(record: ContactRecord): Promise<boolean> {
  return postToSheets({
    type: 'contact',
    name: record.name,
    email: record.email,
    phone: record.phone,
    message: record.message,
  })
}

export async function syncToGoogleSheets(record: BookingRecord): Promise<boolean> {
  return postToSheets({
    type: 'booking',
    reference: record.reference,
    fullName: record.fullName,
    dateOfBirth: record.dateOfBirth,
    insuranceProvider: record.insuranceProvider,
    insuranceMemberId: record.insuranceMemberId,
    reasonForPT: record.reasonForPT,
  })
}
