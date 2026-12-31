import { Suspense } from 'react';
import { asc, desc, eq } from 'drizzle-orm';
import type { Metadata } from 'next';
import { db } from '@/src/db/index.ts';
import { colleges } from '@/src/db/schema.ts';
import { ensureDatabaseSeeded } from '@/src/db/seed.ts';
import { IMAGES } from '@/src/lib/constants';
import { PageHeader } from '@/components/PageHeader';
import { CampusImage } from '@/components/CampusImage';
import { CollegeCard } from '@/components/CollegeCard';
import { EnquiryForm } from '@/components/EnquiryForm';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Study Abroad & International Admissions – Rudra Campus',
  description:
    'Transparent guidance for Indian students pursuing higher education in the UK, Germany, Canada, Ireland, and NMC-compliant MBBS destinations.',
};

export default async function StudyAbroadPage() {
  await ensureDatabaseSeeded();
  const abroadColleges = await db
    .select()
    .from(colleges)
    .where(eq(colleges.isStudyAbroad, true))
    .orderBy(desc(colleges.isFeatured), asc(colleges.name));

  return (
    <div className="bg-[#F5F8FC] min-h-screen pb-20">
      <PageHeader
        breadcrumb="Study Abroad"
        title="International Education Guidance"
        subtitle="Navigate overseas university shortlisting, SOP/LOR readiness, APS & English proficiency prep, scholarship checks, and student visa documentation."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 min-h-[260px]">
            <CampusImage
              src={IMAGES.studyAbroad}
              alt="International sandstone university quadrangle"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 p-8 sm:p-10 space-y-4 flex flex-col justify-center">
            <h2 className="text-2xl font-bold text-[#102A56]">
              Honest Overseas Planning Without Hidden Costs
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Before applying internationally, students should calculate total cost of
              tuition, living expenses, blocked account / financial proof requirements,
              health insurance, and post-study licensing rules (especially NEET-UG and FMGL
              compliance for MBBS abroad).
            </p>
            <div className="grid grid-cols-2 gap-3 text-xs font-medium text-[#102A56] pt-2">
              <p>· United Kingdom (UK)</p>
              <p>· Germany Public Universities</p>
              <p>· Canada & Ireland</p>
              <p>· NMC-Compliant MBBS Abroad</p>
            </div>
          </div>
        </div>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-[#102A56]">
            Sample International University Listings
          </h2>
          <Suspense fallback={null}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {abroadColleges.map((c) => (
                <CollegeCard key={c.id} college={c} />
              ))}
            </div>
          </Suspense>
        </section>

        <section className="max-w-3xl mx-auto">
          <EnquiryForm
            defaultCourse="Study Abroad"
            heading="Request Study Abroad Profile Evaluation"
          />
        </section>
      </div>
    </div>
  );
}
