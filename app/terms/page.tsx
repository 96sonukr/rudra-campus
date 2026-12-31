import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'Terms & Conditions – Rudra Campus',
  description: 'Terms governing use of the Rudra Campus education discovery portal.',
};

export default function TermsPage() {
  return (
    <div className="bg-[#F5F8FC] min-h-screen pb-20">
      <PageHeader
        breadcrumb="Terms & Conditions"
        title="Terms & Conditions"
        subtitle="Clear terms for using Rudra Campus counselling resources and directory tools."
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white border border-slate-200 rounded-lg p-8 sm:p-10 space-y-6 text-sm text-slate-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#102A56]">1. Informational Guidance</h2>
            <p>
              Rudra Campus provides education consultancy, course comparison, and admission
              process guidance. Final admission decisions, eligibility interpretations, fee
              changes, and seat allotments are determined strictly by the respective
              universities, colleges, and statutory counselling authorities.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#102A56]">2. User Responsibilities</h2>
            <p>
              Users agree to submit accurate academic and contact details during enquiry
              submission and to verify official notices, accreditation certificates, and
              bank/fee receipts directly with the admitting institution before making any
              payments.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#102A56]">3. Accounts & Admin Access</h2>
            <p>
              Student and administrator accounts are secured through role-based access
              controls. Unauthorised attempts to access restricted portal routes or misuse
              contact forms are prohibited.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
