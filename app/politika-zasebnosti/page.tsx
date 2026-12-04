import type { Metadata } from 'next';
import Link from 'next/link';
import PageIntro from '@/components/PageIntro';
import { COMPANY_INFO } from '@/lib/company-info';

export const metadata: Metadata = {
  title: 'Zasebnost | Lumeli',
  description: 'Privacy policy for Lumeli - Centurion Web Studio. Learn about data collection, processing, and your rights.',
};

export default function PrivacyPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="Privacy"
        title="Your Privacy Matters"
        description="Learn how Lumeli collects, uses, and protects your personal data. Your rights and our commitments."
      />
      <section className="bg-white px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-3xl space-y-10 text-base leading-8 text-[#425b4e]">
          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">Data Controller</h2>
            <p className="mt-4">Data controller is {COMPANY_INFO.legalName}, {COMPANY_INFO.address.street}, {COMPANY_INFO.address.postalCode} {COMPANY_INFO.address.city}, {COMPANY_INFO.address.country}, Reg. No: {COMPANY_INFO.registration.registrationNumber}, VAT ID: {COMPANY_INFO.registration.vatId}. Lumeli is a brand of {COMPANY_INFO.legalName}. Contact: {COMPANY_INFO.contact.email}</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">Contact Form Processing</h2>
            <p className="mt-4">We will clearly present the purpose of data processing, legal basis, retention period, recipients, and rights before enabling the contact form. Currently, online inquiry submission is temporarily disabled.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">Email Communications & Rights</h2>
            <p className="mt-4">When you contact us via email, we process the information you provide for responding to your inquiry and potential collaboration. Legal basis is based on your request or legitimate business interest. You have the right to access, correct, delete, restrict processing, data portability, and object to processing. You may also file complaints with the Information Commissioner of Slovenia (PIA RS) at https://www.ip-rs.si/.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">Technical Services</h2>
            <p className="mt-4">Details regarding hosting, analytics, and cookies will be specified in the complete privacy policy when published. Currently under development.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">Before Public Publication</h2>
            <p className="mt-4">This page is a working draft and does not constitute the final privacy policy. The complete policy will be published after review and verification.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">Automated Processing & Profiling</h2>
            <p className="mt-4">We do not use automated decision-making or profiling that significantly affects your rights. All data processing is manual and purposeful.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">International Data Transfers</h2>
            <p className="mt-4">Data may be transferred to countries outside the European Economic Area. We ensure appropriate safeguards are in place for such transfers.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">Your Rights</h2>
            <p className="mt-4">You may exercise your rights by contacting us at {COMPANY_INFO.webStudio.email}. You also have the right to lodge complaints with the Information Commissioner of Slovenia (PIA RS) at https://www.ip-rs.si/.</p>
          </section>

          <Link href="/o-nas-kontakt" className="inline-flex rounded-full bg-[#416b59] px-7 py-3 text-sm font-semibold text-white hover:bg-[#304f42]">Back to Contact ↗</Link>
        </div>
      </section>
    </main>
  );
}