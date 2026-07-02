import Link from 'next/link'
import { CheckCircle, Calendar, Phone, ArrowRight } from 'lucide-react'

interface BookingSuccessProps {
  reference: string
  onBookAnother: () => void
}

export default function BookingSuccess({ reference, onBookAnother }: BookingSuccessProps) {
  return (
    <div className="flex min-h-[calc(100vh-56px)] items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg text-center">
        <div className="inline-flex rounded-full bg-green-100 p-5 mb-6">
          <CheckCircle className="h-12 w-12 text-green-600" />
        </div>

        <h1 className="text-3xl font-extrabold text-foreground mb-2">Booking Submitted!</h1>
        <p className="text-muted-foreground mb-6">
          We received your appointment request. Our care coordinator will call you within 24 hours to confirm.
        </p>

        <div className="card mb-8">
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Your booking reference</p>
          <p className="text-2xl font-extrabold text-accent-500 tracking-wider">{reference}</p>
          <p className="mt-2 text-xs text-muted-foreground">Save this reference number for your records</p>
        </div>

        <div className="card mb-8 text-left space-y-3">
          <h2 className="text-sm font-bold text-foreground">What happens next?</h2>
          <div className="flex gap-3 text-sm">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-500 text-xs font-bold text-white">1</span>
            <p className="text-muted-foreground">Check your email for a confirmation with your booking details</p>
          </div>
          <div className="flex gap-3 text-sm">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-500 text-xs font-bold text-white">2</span>
            <p className="text-muted-foreground">Our team will call you within 24 hours to confirm your appointment</p>
          </div>
          <div className="flex gap-3 text-sm">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-500 text-xs font-bold text-white">3</span>
            <p className="text-muted-foreground">We&apos;ll verify your insurance benefits before your first visit</p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <Link href="/client" className="btn-primary w-full gap-2">
            <Calendar className="h-4 w-4" />
            View My Appointments
          </Link>
          <button onClick={onBookAnother} className="btn-outline w-full gap-2">
            <ArrowRight className="h-4 w-4" />
            Book Another Appointment
          </button>
          <a href="tel:+13479970221" className="inline-flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors py-2">
            <Phone className="h-4 w-4" />
            Questions? Call 347-997-0221
          </a>
        </div>
      </div>
    </div>
  )
}
