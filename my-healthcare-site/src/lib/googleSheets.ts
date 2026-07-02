import { BookingRecord } from '@/types/booking'

// Secondary sync — never throws. If Sheets fails, the booking is still saved in Supabase.
export async function syncToGoogleSheets(record: BookingRecord): Promise<boolean> {
  const url = process.env.GOOGLE_SCRIPT_URL
  if (!url) {
    console.warn('GOOGLE_SCRIPT_URL not set — skipping Sheets sync')
    return false
  }

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 5000)

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        reference: record.reference,
        fullName: record.fullName,
        dateOfBirth: record.dateOfBirth,
        insuranceProvider: record.insuranceProvider,
        insuranceMemberId: record.insuranceMemberId,
        reasonForPT: record.reasonForPT,
      }),
      signal: controller.signal,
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
