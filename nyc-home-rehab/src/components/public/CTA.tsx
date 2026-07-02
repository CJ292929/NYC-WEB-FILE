import { Calendar, Phone } from 'lucide-react'
import BookNowButton from '@/components/shared/BookNowButton'

export default function CTA() {
  return (
    <section className="section-padding bg-accent-500">
      <div className="container-max text-center">
        <h2 className="mb-4 text-3xl font-extrabold text-white sm:text-4xl">
          Ready to Start Your Recovery?
        </h2>
        <p className="mb-8 text-lg text-white/80 max-w-2xl mx-auto">
          Book your appointment online in minutes or call us to speak with a care coordinator.
          Same-week appointments available.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <BookNowButton size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-accent-500" />
          <a
            href="tel:+13479970221"
            className="inline-flex items-center gap-2 rounded-lg border-2 border-white/40 px-8 py-4 text-base font-semibold text-white transition-all hover:border-white hover:bg-white/10"
          >
            <Phone className="h-5 w-5" />
            347-997-0221
          </a>
        </div>
      </div>
    </section>
  )
}
