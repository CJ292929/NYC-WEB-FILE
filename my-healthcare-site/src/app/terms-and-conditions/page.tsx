import type { Metadata } from 'next'
import Link from 'next/link'
import PageHero from '@/components/PageHero'

export const metadata: Metadata = {
  title: 'Terms & Conditions | NYC HOME REHAB PHYSICAL THERAPY',
  description:
    "Read the Terms & Conditions governing the use of NYC HOME REHAB PHYSICAL THERAPY's website, appointment scheduling, and SMS communications.",
}

const SECTION_CLASS = 'py-10 border-b border-gray-100 last:border-b-0'
const H2_CLASS = 'text-2xl md:text-3xl font-bold text-primary-600 mb-4'
const P_CLASS = 'text-gray-700 leading-relaxed mb-4'
const UL_CLASS = 'list-disc pl-6 space-y-2 text-gray-700 leading-relaxed mb-4'

export default function TermsAndConditionsPage() {
  return (
    <div className="pt-16">
      <PageHero
        badge="LEGAL"
        heading="Terms & Conditions"
        description="The terms that govern your use of NYC HOME REHAB PHYSICAL THERAPY's website and services."
      />

      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="max-w-3xl mx-auto">
          <p className="text-sm font-semibold text-gray-500 mb-10">
            Effective Date: August 2, 2026
          </p>

          <div className={SECTION_CLASS}>
            <h2 className={H2_CLASS}>1. Acceptance of Terms</h2>
            <p className={P_CLASS}>
              By accessing or using this website, you agree to be bound by these Terms &amp;
              Conditions. If you do not agree to these terms, please do not use this website.
            </p>
          </div>

          <div className={SECTION_CLASS}>
            <h2 className={H2_CLASS}>2. Healthcare Services Disclaimer</h2>
            <p className={P_CLASS}>
              Information provided on this website is general informational content and is not a
              medical diagnosis or an individualized treatment plan. Use of this website, its
              forms, or its chatbot does not automatically establish a patient-provider
              relationship. Clinical decisions should always be made in consultation with a
              qualified healthcare professional. This website and its forms are not intended for
              medical emergencies. If you are experiencing a medical emergency, call 911 or go to
              the nearest emergency department immediately.
            </p>
          </div>

          <div className={SECTION_CLASS}>
            <h2 className={H2_CLASS}>3. Appointment Scheduling</h2>
            <p className={P_CLASS}>
              Submissions made through our forms or booking tools are requests only. Submitting a
              request does not guarantee an appointment. An appointment is confirmed only after
              direct confirmation from NYC HOME REHAB PHYSICAL THERAPY. You are responsible for
              providing accurate contact and appointment information.
            </p>
          </div>

          <div className={SECTION_CLASS}>
            <h2 className={H2_CLASS}>4. SMS Communications</h2>
            <ul className={UL_CLASS}>
              <li>
                By providing your phone number, you consent to receive SMS messages regarding
                appointments, reminders, and customer support.
              </li>
              <li>Message frequency may vary.</li>
              <li>Message and data rates may apply.</li>
              <li>Reply STOP to opt out.</li>
              <li>Reply HELP for assistance.</li>
            </ul>
            <p className={P_CLASS}>
              Consent to receive SMS messages is not a condition of receiving healthcare services.
            </p>
          </div>

          <div className={SECTION_CLASS}>
            <h2 className={H2_CLASS}>5. User Responsibilities</h2>
            <p className={P_CLASS}>When using this website, you agree to:</p>
            <ul className={UL_CLASS}>
              <li>Provide accurate information</li>
              <li>Avoid submitting false or misleading requests</li>
              <li>Avoid misuse of forms, the chatbot, or booking tools</li>
              <li>Avoid uploading or transmitting harmful code</li>
              <li>Avoid impersonating another person</li>
            </ul>
          </div>

          <div className={SECTION_CLASS}>
            <h2 className={H2_CLASS}>6. Privacy</h2>
            <p className={P_CLASS}>
              Your use of this website is also governed by our{' '}
              <Link
                href="/privacy-policy"
                className="text-primary-600 hover:underline font-medium"
              >
                Privacy Policy
              </Link>
              , which explains how we collect, use, and protect your information.
            </p>
          </div>

          <div className={SECTION_CLASS}>
            <h2 className={H2_CLASS}>7. Intellectual Property</h2>
            <p className={P_CLASS}>
              Website content, branding, graphics, text, and layout are owned by or licensed to
              NYC HOME REHAB PHYSICAL THERAPY. Content may not be copied, reproduced, or
              commercially reused without permission, except as allowed by law.
            </p>
          </div>

          <div className={SECTION_CLASS}>
            <h2 className={H2_CLASS}>8. Limitation of Liability</h2>
            <p className={P_CLASS}>
              To the extent permitted by applicable law, NYC HOME REHAB PHYSICAL THERAPY is not
              liable for indirect, incidental, or consequential damages arising from your use of
              this website. This website is provided on an &quot;as available&quot; basis, and use
              of this website is at your own discretion and risk.
            </p>
          </div>

          <div className={SECTION_CLASS}>
            <h2 className={H2_CLASS}>9. Changes to These Terms</h2>
            <p className={P_CLASS}>
              We may update these Terms &amp; Conditions from time to time to reflect changes in
              our practices or for other operational, legal, or regulatory reasons. The effective
              date at the top of this page indicates when these terms were last updated.
            </p>
          </div>

          <div className="pt-10">
            <h2 className={H2_CLASS}>10. Contact Information</h2>
            <p className={P_CLASS}>
              If you have questions about these Terms &amp; Conditions, please contact us:
            </p>
            <ul className={UL_CLASS}>
              <li>NYC HOME REHAB PHYSICAL THERAPY</li>
              <li>
                Website:{' '}
                <a
                  href="https://nychomerehab.com"
                  className="text-primary-600 hover:underline font-medium"
                >
                  https://nychomerehab.com
                </a>
              </li>
              <li>
                Phone:{' '}
                <a href="tel:+13479970221" className="text-primary-600 hover:underline font-medium">
                  347-997-0221
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
