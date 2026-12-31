import { asc } from 'drizzle-orm';
import type { Metadata } from 'next';
import { Award, ExternalLink, Phone } from 'lucide-react';
import { db } from '@/src/db/index.ts';
import { scholarships } from '@/src/db/schema.ts';
import { ensureDatabaseSeeded } from '@/src/db/seed.ts';
import { BRAND } from '@/src/lib/constants';
import { PageHeader } from '@/components/PageHeader';
import { EnquiryForm } from '@/components/EnquiryForm';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Scholarships & Financial Aid Guide – Rudra Campus',
  description:
    'Understand eligibility, deadlines, and document checklists for NSP, state post-matric scholarships, Bihar Student Credit Card, and merit waivers.',
};

export default async function ScholarshipsPage() {
  await ensureDatabaseSeeded();
  const rows = await db.select().from(scholarships).orderBy(asc(scholarships.id));

  return (
    <div className="bg-[#F5F8FC] min-h-screen pb-20">
      <PageHeader
        breadcrumb="Scholarships"
        title="Scholarships & Financial Aid Guidance"
        subtitle="Reference guides for central government, state welfare, education finance schemes, and international merit waivers. Always confirm current dates on official portals."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-5">
          {rows.map((s) => (
            <article
              key={s.id}
              className="bg-white border border-slate-200 rounded-lg p-6 space-y-3"
            >
              <div className="flex items-start justify-between gap-4">
                <Award className="w-5 h-5 text-[#D6AD60] shrink-0 mt-0.5" />
                <span className="text-xs text-slate-500">{s.category}</span>
              </div>
              <h2 className="text-xl font-bold text-[#102A56]">{s.title}</h2>
              <p className="text-xs text-slate-500">
                {s.provider} · {s.verificationStatus}
              </p>
              <dl className="space-y-2.5 text-sm pt-2 border-t border-slate-100">
                <div>
                  <dt className="text-xs font-semibold text-slate-500">Eligibility</dt>
                  <dd className="text-slate-700 mt-0.5 leading-relaxed">{s.eligibility}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-slate-500">Support Summary</dt>
                  <dd className="text-[#102A56] font-medium mt-0.5">{s.amountInfo}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-slate-500">Typical Timeline</dt>
                  <dd className="text-slate-700 mt-0.5">{s.deadlineInfo}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-slate-500">
                    Application Guidance
                  </dt>
                  <dd className="text-slate-700 mt-0.5 leading-relaxed">
                    {s.applicationGuidance}
                  </dd>
                </div>
              </dl>
              {s.officialPortal && (
                <a
                  href={s.officialPortal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline pt-1"
                >
                  <span>Visit Official Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </article>
          ))}
        </div>

        <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
          <div className="bg-[#102A56] text-white rounded-lg p-6 space-y-3">
            <h2 className="text-lg font-bold">Need Scholarship Eligibility Check?</h2>
            <p className="text-sm text-slate-200">
              Speak directly with our advisory desk for document readiness review.
            </p>
            <div className="flex flex-wrap gap-3 text-sm font-semibold tabular-nums">
              <a href={BRAND.helpline1Href} className="inline-flex items-center gap-1.5 text-[#D6AD60] hover:text-white">
                <Phone className="w-4 h-4" />
                {BRAND.helpline1Display}
              </a>
              <a href={BRAND.helpline2Href} className="inline-flex items-center gap-1.5 text-[#D6AD60] hover:text-white">
                <Phone className="w-4 h-4" />
                {BRAND.helpline2Display}
              </a>
            </div>
          </div>
          <EnquiryForm compact heading="Ask About Scholarships" />
        </div>
      </div>
    </div>
  );
}
