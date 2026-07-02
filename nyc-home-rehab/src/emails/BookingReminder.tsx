import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
  Hr,
  Link,
} from '@react-email/components'
import { formatDate, formatTime } from '@/lib/utils'

interface BookingReminderEmailProps {
  firstName: string
  reference: string
  serviceName: string
  confirmedDate: string
  confirmedTime: string
  locationType: 'clinic' | 'home_visit'
  clinicAddress?: string
}

export default function BookingReminderEmail({
  firstName,
  reference,
  serviceName,
  confirmedDate,
  confirmedTime,
  locationType,
  clinicAddress,
}: BookingReminderEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Reminder: Your appointment tomorrow — {reference}</Preview>
      <Body style={{ backgroundColor: '#f9fafb', fontFamily: 'Inter, Arial, sans-serif' }}>
        <Container style={{ maxWidth: '560px', margin: '40px auto', backgroundColor: '#ffffff', borderRadius: '12px', overflow: 'hidden' }}>
          <Section style={{ background: 'linear-gradient(135deg, #0A1F44, #2563EB)', padding: '32px 40px' }}>
            <Heading style={{ color: '#ffffff', fontSize: '20px', fontWeight: 800, margin: 0 }}>
              Appointment Reminder
            </Heading>
            <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: '12px', margin: '4px 0 0' }}>
              NYC Home Rehab Physical Therapy
            </Text>
          </Section>

          <Section style={{ padding: '32px 40px' }}>
            <Text style={{ fontSize: '15px', color: '#374151' }}>
              Hi {firstName}, this is a reminder about your appointment tomorrow.
            </Text>

            <Section style={{ borderLeft: '3px solid #2563EB', paddingLeft: '16px', margin: '24px 0' }}>
              <Text style={{ fontSize: '14px', fontWeight: 700, color: '#1a1a2e', margin: '0 0 8px' }}>{serviceName}</Text>
              <Text style={{ fontSize: '14px', color: '#374151', margin: '4px 0' }}>
                <strong>Date:</strong> {formatDate(confirmedDate)}
              </Text>
              <Text style={{ fontSize: '14px', color: '#374151', margin: '4px 0' }}>
                <strong>Time:</strong> {formatTime(confirmedTime)}
              </Text>
              <Text style={{ fontSize: '14px', color: '#374151', margin: '4px 0' }}>
                <strong>Location:</strong>{' '}
                {locationType === 'home_visit' ? 'Your therapist will come to your home' : clinicAddress ?? 'NYC Home Rehab Clinic'}
              </Text>
              <Text style={{ fontSize: '12px', color: '#9ca3af', margin: '4px 0' }}>Ref: {reference}</Text>
            </Section>

            <Text style={{ fontSize: '14px', color: '#374151' }}>
              Please arrive 10 minutes early (or be ready at home) and bring a valid ID and your insurance card.
            </Text>

            <Hr style={{ borderColor: '#e5e7eb', margin: '24px 0' }} />

            <Text style={{ fontSize: '14px', color: '#6b7280' }}>
              Need to reschedule?{' '}
              <Link href="tel:+13479970221" style={{ color: '#2563EB' }}>Call 347-997-0221</Link>
              {' '}at least 24 hours in advance.
            </Text>
          </Section>

          <Section style={{ backgroundColor: '#f9fafb', padding: '20px 40px', borderTop: '1px solid #e5e7eb' }}>
            <Text style={{ fontSize: '12px', color: '#9ca3af', textAlign: 'center', margin: 0 }}>
              NYC Home Rehab Physical Therapy PLLC · 347-997-0221
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}
