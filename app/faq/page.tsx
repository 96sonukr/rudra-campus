import type { Metadata } from 'next';
import { BRAND, HOME_FAQS } from '@/src/lib/constants';
import { PageHeader } from '@/components/PageHeader';
import { FaqAccordion } from '@/components/FaqAccordion';

export const metadata: Metadata = {
  title: 'FAQ – Rudra Campus',
  description:
    'Frequently asked questions about Rudra Campus counselling, college verification labels, scholarships, and admissions.',
};

const EXTRA_FAQS = [
  ...HOME_FAQS,
  {
    q: 'How can I compare multiple colleges before applying?',
    a: 'Click Compare on up to three institutions in Explore Colleges, then open Compare Colleges from the top header to review fees, approvals, eligibility, and hostel details side by side.',
  },
  {
    q: 'Is my enquiry information kept private?',
    a: 'Yes. Information submitted through the admission enquiry form is stored securely and used only to respond to your counselling request based on your explicit consent.',
  },
  {
    q: 'What are the official Rudra Campus helpline numbers?',
    a: `You can reach our official admission helplines directly at ${BRAND.helpline1Display} and ${BRAND.helpline2Display}, or chat with us on WhatsApp at ${BRAND.helpline1}.`,
  },
];

export default function FaqPage() {
  return (
    <div className="bg-[#F5F8FC] min-h-screen pb-20">
      <PageHeader
        breadcrumb="FAQ"
        title="Frequently Asked Questions"
        subtitle="Direct answers on how college discovery, verification labels, scholarships, and admission counselling work at Rudra Campus."
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-10">
          <FaqAccordion items={EXTRA_FAQS} />
        </div>
      </div>
    </div>
  );
}
