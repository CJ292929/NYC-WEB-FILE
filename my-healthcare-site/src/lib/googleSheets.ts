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
    phone: record.phone,
    email: record.email,
    dateOfBirth: record.dateOfBirth,
    insuranceProvider: record.insuranceProvider,
    insuranceMemberId: record.insuranceMemberId,
    reasonForPT: record.reasonForPT,
    ...(record.otherInsurance ? { otherInsurance: record.otherInsurance } : {}),
  })
}

interface AppointmentRecord {
  firstName: string
  lastName: string
  phone?: string
  email?: string
  service?: string
  insurance?: string
  otherInsurance?: string
  preferredDate?: string
  preferredTime?: string
  borough?: string
  message?: string
  pageSource?: string
  status?: string
}

export async function syncAppointmentToSheets(record: AppointmentRecord): Promise<boolean> {
  return postToSheets({
    type: 'appointment',
    firstName:     record.firstName,
    lastName:      record.lastName,
    phone:         record.phone         || '',
    email:         record.email         || '',
    service:       record.service       || '',
    insurance:     record.insurance     || '',
    preferredDate: record.preferredDate || '',
    preferredTime: record.preferredTime || '',
    borough:       record.borough       || '',
    message:       record.message       || '',
    pageSource:    record.pageSource    || '',
    status:        record.status        || 'New Lead',
    ...(record.otherInsurance ? { otherInsurance: record.otherInsurance } : {}),
  })
}
