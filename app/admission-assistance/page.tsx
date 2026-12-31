import { Suspense } from 'react';
import type { Metadata } from 'next';
import { CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { BRAND } from '@/src/lib/constants';
import { PageHeader } from '@/components/PageHeader';
import { EnquiryForm } from '@/components/EnquiryForm';

export const metadata: Metadata = {
  title: 'Admission Assistance & Enquiry – Rudra Campus',
  description:
    'Submit your admission enquiry with Rudra Campus to receive a tracked Lead ID, or call 9693902085 / 8102989406 for direct counselling.',
};

function AssistanceFormWrapper({
  defaultCollege,
  defaultCourse,
}: {
  defaultCollege: string;
  defaultCourse: string;
}) {
  return (
    <EnquiryForm
      defaultCollege={defaultCollege}
      defaultCourse={defaultCourse}
      heading="Admission Enquiry Form"
    />
  );
}

export default async function AdmissionAssistancePage({
  searchParams,
}: {
  searchParams: Promise<{ college?: string; course?: string }>;
}) {
  const sp = await searchParams;

  return (
    <div className="bg-[#F5F8FC] min-h-screen pb-20">
      <PageHeader
        breadcrumb="Admission Assistance"
        title="Admission Assistance & Smart Enquiry"
        subtitle="Get a tracked Lead ID, document checklist, counselling portal reminders, and transparent guidance for India and abroad."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#102A56] text-white rounded-lg p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-bold">Call for Admission Guidance</h2>
            <p className="text-sm text-slate-200 leading-relaxed">
              Reach our official admission helplines directly ({BRAND.counselHours}):
            </p>
            <div className="space-y-2.5">
              <a
                href={BRAND.helpline1Href}
                className="flex items-center justify-center gap-2 px-4 py-3 bg-[#D6AD60] text-[#102A56] font-bold rounded-md text-sm tabular-nums"
              >
                <Phone className="w-4 h-4" />
                <span>{BRAND.helpline1Display}</span>
              </a>
              <a
                href={BRAND.helpline2Href}
                className="flex items-center justify-center gap-2 px-4 py-3 bg-white/10 border border-white/25 text-white font-bold rounded-md text-sm tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#D6AD60]" />
                <span>{BRAND.helpline2Display}</span>
              </a>
              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-3 bg-[#15803D] text-white font-semibold rounded-md text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp: {BRAND.helpline1}</span>
              </a>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
            <h3 className="text-base font-bold text-[#102A56]">
              What Our Assistance Covers
            </h3>
            <ul className="space-y-3 text-sm text-slate-600">
              {[
                'Eligibility verification for UG, PG, Diploma, and lateral entry',
                'Central and state counselling timeline reminders',
                'Official fee schedule & statutory approval checklist',
                'Scholarship & education loan document readiness',
                'No false guarantees — transparent admission guidance only',
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Suspense fallback={null}>
            <AssistanceFormWrapper
              defaultCollege={sp.college ?? ''}
              defaultCourse={sp.course ?? ''}
            />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
