import type { Metadata } from 'next'
import Link from 'next/link'
import PageHero from '@/components/PageHero'

export const metadata: Metadata = {
  title: 'Privacy Policy | NYC HOME REHAB Physical Therapy',
  description:
    'Learn how NYC HOME REHAB Physical Therapy collects, uses, protects, and manages personal information, including mobile phone and SMS consent data.',
}

const SECTION_CLASS = 'py-10 border-b border-gray-100 last:border-b-0'
const H2_CLASS = 'text-2xl md:text-3xl font-bold text-primary-600 mb-4'
const P_CLASS = 'text-gray-700 leading-relaxed mb-4'
const UL_CLASS = 'list-disc pl-6 space-y-2 text-gray-700 leading-relaxed mb-4'

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-16">
      <PageHero
        badge="LEGAL"
        heading="Privacy Policy"
        description="How NYC HOME REHAB Physical Therapy collects, uses, and protects your information."
      />

      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="max-w-3xl mx-auto">
          <p className="text-sm font-semibold text-gray-500 mb-10">
            Effective Date: August 1, 2026
          </p>

          <div className={SECTION_CLASS}>
            <h2 className={H2_CLASS}>Introduction</h2>
            <p className={P_CLASS}>
              NYC HOME REHAB Physical Therapy (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;)
              respects your privacy. This Privacy Policy explains how we collect, use, share, and
              protect information when you visit our website, submit a form, request an
              appointment, or communicate with us, including by SMS.
            </p>
          </div>

          <div className={SECTION_CLASS}>
            <h2 className={H2_CLASS}>Information We Collect</h2>
            <p className={P_CLASS}>
              When you interact with our website, forms, or chatbot, we may collect the following
              types of information:
            </p>
            <ul className={UL_CLASS}>
              <li>Name</li>
              <li>Email address</li>
              <li>Telephone or mobile number</li>
              <li>Appointment request information</li>
              <li>Service inquiry details</li>
              <li>Messages submitted through forms or chatbot</li>
              <li>SMS consent status</li>
              <li>SMS consent timestamp and source, when applicable</li>
              <li>
                Basic technical information such as browser, device, and usage data when collected
              </li>
            </ul>
          </div>

          <div className={SECTION_CLASS}>
            <h2 className={H2_CLASS}>How We Use Information</h2>
            <p className={P_CLASS}>Information we collect may be used to:</p>
            <ul className={UL_CLASS}>
              <li>Respond to inquiries</li>
              <li>Schedule appointments</li>
              <li>Provide appointment reminders</li>
              <li>Communicate service-related updates</li>
              <li>Provide requested healthcare-service information</li>
              <li>Improve website functionality</li>
              <li>Prevent misuse or security incidents</li>
              <li>Send SMS communications only where appropriate consent has been provided</li>
            </ul>
          </div>

          <div className={SECTION_CLASS}>
            <h2 className={H2_CLASS}>Appointment and Service Communications</h2>
            <p className={P_CLASS}>
              When you request an appointment or ask about our services, we use the information you
              provide to respond to your request, coordinate scheduling, and follow up regarding the
              care you have requested. We may contact you by phone, email, or SMS to confirm details,
              provide reminders, or share relevant service updates.
            </p>
          </div>

          <div className={SECTION_CLASS}>
            <h2 className={H2_CLASS}>SMS Communications &amp; Consent</h2>
            <p className={P_CLASS}>
              NYC HOME REHAB Physical Therapy may collect your mobile telephone number and your SMS
              consent selection when you submit a website form. We use this information to respond
              to inquiries, assist with appointment scheduling, send reminders, and provide
              service-related updates when authorized.
            </p>
            <p className={P_CLASS}>
              Message frequency may vary. Message and data rates may apply. Reply STOP to opt out of
              further SMS messages and reply HELP for assistance. Consent to receive SMS messages is
              not a condition of receiving healthcare services.
            </p>
            <p className={P_CLASS}>
              No mobile information will be shared with third parties/affiliates for marketing/promotional
              purposes. All other categories exclude text messaging originator opt-in data and consent;
              this information will not be shared with any third parties. Mobile information, including
              telephone numbers and SMS consent records, will not be sold or rented.
            </p>
            <p className={P_CLASS}>
              We may use trusted service providers solely as necessary to provide our communications and
              operational services. These service providers are not permitted to use mobile information or
              SMS opt-in data for their own marketing or promotional purposes.
            </p>
          </div>

          <div className={SECTION_CLASS}>
            <h2 className={H2_CLASS}>Sharing of Information</h2>
            <p className={P_CLASS}>Information may be shared with:</p>
            <ul className={UL_CLASS}>
              <li>Website hosting providers</li>
              <li>Form-processing providers</li>
              <li>Database providers</li>
              <li>Email or messaging service providers</li>
              <li>Scheduling or operational service providers</li>
              <li>Professional advisers or authorities where legally required</li>
            </ul>
            <p className={P_CLASS}>
              We do not sell personal data for third-party marketing purposes.
            </p>
          </div>

          <div className={SECTION_CLASS}>
            <h2 className={H2_CLASS}>Cookies</h2>
            <p className={P_CLASS}>
              Our website may use cookies and similar technologies to support core functionality,
              remember preferences, and understand basic usage patterns. You can control or disable
              cookies through your browser settings; doing so may affect certain website features.
            </p>
          </div>

          <div className={SECTION_CLASS}>
            <h2 className={H2_CLASS}>Data Security</h2>
            <p className={P_CLASS}>
              We use reasonable administrative, technical, and organizational safeguards designed to
              protect personal information from unauthorized access, use, or disclosure. No method of
              transmission or storage is completely free of risk, and we cannot guarantee absolute
              security.
            </p>
          </div>

          <div className={SECTION_CLASS}>
            <h2 className={H2_CLASS}>Data Retention</h2>
            <p className={P_CLASS}>
              We retain personal information for as long as reasonably necessary to fulfill the
              purposes described in this policy, respond to your inquiries, provide requested
              services, and meet applicable legal, accounting, or record-keeping obligations.
            </p>
          </div>

          <div className={SECTION_CLASS}>
            <h2 className={H2_CLASS}>Third-Party Services</h2>
            <p className={P_CLASS}>
              We may rely on trusted third-party service providers to operate parts of our website
              and communications, such as hosting, form processing, database management, email or
              SMS delivery, and appointment scheduling. These providers process information only as
              needed to perform their services and are subject to appropriate confidentiality and
              data-protection obligations. Our website may also contain links to third-party
              websites; we are not responsible for the privacy practices or content of those
              external sites.
            </p>
          </div>

          <div className={SECTION_CLASS}>
            <h2 className={H2_CLASS}>Your Rights</h2>
            <ul className={UL_CLASS}>
              <li>You may request access, correction, or deletion of your information where applicable</li>
              <li>You may withdraw SMS consent at any time by replying STOP</li>
              <li>You may contact us with any privacy-related questions</li>
              <li>Withdrawal of consent does not affect processing already lawfully completed</li>
            </ul>
          </div>

          <div className={SECTION_CLASS}>
            <h2 className={H2_CLASS}>Children&apos;s Privacy</h2>
            <p className={P_CLASS}>
              Our website and services are not directed to children, and we do not knowingly collect
              personal information from children. If you believe a child has provided us with
              personal information, please contact us so we can address it.
            </p>
          </div>

          <div className={SECTION_CLASS}>
            <h2 className={H2_CLASS}>Updates to This Privacy Policy</h2>
            <p className={P_CLASS}>
              We may update this Privacy Policy from time to time to reflect changes in our practices
              or for other operational, legal, or regulatory reasons. The effective date at the top
              of this page indicates when this policy was last updated.
            </p>
          </div>

          <div className="pt-10">
            <h2 className={H2_CLASS}>Contact Information</h2>
            <p className={P_CLASS}>
              If you have questions about this Privacy Policy, please contact us:
            </p>
            <ul className={UL_CLASS}>
              <li>NYC HOME REHAB Physical Therapy</li>
              <li>
                Phone:{' '}
                <a href="tel:+13479970221" className="text-primary-600 hover:underline font-medium">
                  347-997-0221
                </a>
              </li>
              <li>
                Website:{' '}
                <Link href="/" className="text-primary-600 hover:underline font-medium">
                  nychomerehab.com
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
