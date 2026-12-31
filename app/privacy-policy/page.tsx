import type { Metadata } from 'next';
import { BRAND } from '@/src/lib/constants';
import { PageHeader } from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'Privacy Policy – Rudra Campus',
  description: 'How Rudra Campus handles student account and admission enquiry data.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#F5F8FC] min-h-screen pb-20">
      <PageHeader
        breadcrumb="Privacy Policy"
        title="Privacy Policy"
        subtitle="Transparent handling of student enquiry, account, and counselling data."
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white border border-slate-200 rounded-lg p-8 sm:p-10 space-y-6 text-sm text-slate-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#102A56]">1. Information We Collect</h2>
            <p>
              When you submit an admission enquiry or register an account via Google Sign-In,
              we collect only the details you actively provide: name, email address, phone
              number, city, state, academic qualification, course preference, and message.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#102A56]">2. How We Use Information</h2>
            <p>
              Submitted information is used solely to deliver personalised admission
              guidance, track your enquiry status, respond to WhatsApp/phone callback
              requests, and save your favourite colleges inside your dashboard. We do not
              sell student contact records.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#102A56]">3. Security & Consent</h2>
            <p>
              Protected APIs require verified authentication tokens, and form submissions
              require explicit consent before storing contact details. To request deletion
              of your enquiry record, reach us at {BRAND.email} or call {BRAND.helpline1Display}.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
