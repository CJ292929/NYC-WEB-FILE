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

interface BookingConfirmedEmailProps {
  firstName: string
  reference: string
  serviceName: string
  preferredDate: string
  preferredTime: string
}

export default function BookingConfirmedEmail({
  firstName,
  reference,
  serviceName,
  preferredDate,
  preferredTime,
}: BookingConfirmedEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Your booking request {reference} has been received — NYC Home Rehab PT</Preview>
      <Body style={{ backgroundColor: '#f9fafb', fontFamily: 'Inter, Arial, sans-serif' }}>
        <Container style={{ maxWidth: '560px', margin: '40px auto', backgroundColor: '#ffffff', borderRadius: '12px', overflow: 'hidden' }}>
          {/* Header */}
          <Section style={{ background: 'linear-gradient(135deg, #0A1F44, #2563EB)', padding: '32px 40px' }}>
            <Heading style={{ color: '#ffffff', fontSize: '20px', fontWeight: 800, margin: 0 }}>
              NYC Home Rehab Physical Therapy
            </Heading>
            <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: '12px', margin: '4px 0 0' }}>
              Reclaim Comfort. Restore Confidence. Move Without Limits.
            </Text>
          </Section>

          {/* Body */}
          <Section style={{ padding: '32px 40px' }}>
            <Text style={{ fontSize: '16px', color: '#1a1a2e' }}>Hi {firstName},</Text>
            <Text style={{ fontSize: '15px', color: '#374151' }}>
              Thank you for booking with NYC Home Rehab PT. We&apos;ve received your appointment request and our care coordinator will contact you within 24 hours to confirm.
            </Text>

            {/* Reference box */}
            <Section style={{ backgroundColor: '#EFF6FF', borderRadius: '8px', padding: '20px', margin: '24px 0', textAlign: 'center' }}>
              <Text style={{ fontSize: '12px', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', margin: '0 0 4px' }}>
                Booking Reference
              </Text>
              <Text style={{ fontSize: '24px', fontWeight: 800, color: '#2563EB', fontFamily: 'monospace', margin: 0 }}>
                {reference}
              </Text>
            </Section>

            {/* Details */}
            <Section style={{ borderLeft: '3px solid #2563EB', paddingLeft: '16px', margin: '24px 0' }}>
              <Text style={{ fontSize: '14px', fontWeight: 700, color: '#1a1a2e', margin: '0 0 8px' }}>Appointment Details</Text>
              <Text style={{ fontSize: '14px', color: '#374151', margin: '4px 0' }}><strong>Service:</strong> {serviceName}</Text>
              <Text style={{ fontSize: '14px', color: '#374151', margin: '4px 0' }}><strong>Preferred Date:</strong> {formatDate(preferredDate)}</Text>
              <Text style={{ fontSize: '14px', color: '#374151', margin: '4px 0' }}><strong>Preferred Time:</strong> {formatTime(preferredTime)}</Text>
            </Section>

            <Text style={{ fontSize: '14px', color: '#374151' }}>
              <strong>What happens next:</strong>
            </Text>
            <Text style={{ fontSize: '14px', color: '#374151', lineHeight: '1.7' }}>
              1. Our team will call you within 24 hours to confirm your appointment<br />
              2. We&apos;ll verify your insurance benefits before your visit<br />
              3. You&apos;ll receive a final confirmation with all the details
            </Text>

            <Hr style={{ borderColor: '#e5e7eb', margin: '24px 0' }} />

            <Text style={{ fontSize: '14px', color: '#6b7280' }}>
              Questions? Call us at{' '}
              <Link href="tel:+13479970221" style={{ color: '#2563EB' }}>347-997-0221</Link>
              {' '}or email{' '}
              <Link href="mailto:info@nychomerehab.com" style={{ color: '#2563EB' }}>info@nychomerehab.com</Link>
            </Text>
          </Section>

          {/* Footer */}
          <Section style={{ backgroundColor: '#f9fafb', padding: '20px 40px', borderTop: '1px solid #e5e7eb' }}>
            <Text style={{ fontSize: '12px', color: '#9ca3af', textAlign: 'center', margin: 0 }}>
              NYC Home Rehab Physical Therapy PLLC<br />
              25 W 45th St #507, New York, NY 10036 · 347-997-0221 · info@nychomerehab.com
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}
