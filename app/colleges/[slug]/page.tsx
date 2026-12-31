import Link from 'next/link';
import { notFound } from 'next/navigation';
import { eq } from 'drizzle-orm';
import {
  AlertCircle,
  ArrowLeft,
  Building2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { db } from '@/src/db/index.ts';
import { colleges } from '@/src/db/schema.ts';
import { ensureDatabaseSeeded } from '@/src/db/seed.ts';
import { BRAND } from '@/src/lib/constants';
import { CampusImage } from '@/components/CampusImage';
import { EnquiryForm } from '@/components/EnquiryForm';
import { CollegeDetailActions } from '@/components/CollegeDetailActions';

export const dynamic = 'force-dynamic';

export default async function CollegeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await ensureDatabaseSeeded();
  const { slug } = await params;

  const rows = await db
    .select()
    .from(colleges)
    .where(eq(colleges.slug, slug))
    .limit(1);

  const college = rows[0];
  if (!college) notFound();

  const detailBlocks = [
    { title: 'About College', content: college.about },
    { title: 'Courses Offered', content: college.coursesSummary },
    { title: 'Eligibility Criteria', content: college.eligibility },
    { title: 'Admission Process', content: college.admissionProcess },
    { title: 'Fee Structure', content: `${college.annualFeeDisplay}. Confirm latest academic year tuition, exam, and hostel charges directly with the institution or official counselling notice.` },
    { title: 'Infrastructure & Labs', content: college.infrastructure },
    { title: 'Student Facilities', content: college.facilities },
    { title: 'Hostel Information', content: college.hostelInfo },
  ];

  return (
    <div className="bg-[#F5F8FC] min-h-screen pb-20">
      {/* Header Banner */}
      <section className="bg-[#102A56] text-white py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            href="/colleges"
            className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Explore Colleges</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-xs font-medium text-[#D6AD60]">
                {college.category} · {college.type} · {college.universityType}
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                {college.name}
              </h1>
              <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-200">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#D6AD60]" />
                  {college.address || `${college.city}, ${college.state}`}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-[#D6AD60]" />
                  {college.admissionStatus}
                </span>
              </p>
            </div>
            <div className="lg:col-span-4 rounded-lg overflow-hidden border border-white/20 h-48 bg-[#0A1B38]">
              <CampusImage
                src={college.imageUrl}
                alt={college.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-5">
        <div className="bg-amber-50 border border-amber-200 rounded-md px-4 py-3 flex items-start gap-2.5 text-xs text-amber-900">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
          <span>
            <strong>Verification Label: {college.verificationStatus}.</strong> Rudra Campus
            displays sample details for portal evaluation and never invents approvals,
            rankings, or placement statistics.
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-lg p-6">
            <CollegeDetailActions
              collegeId={college.id}
              slug={college.slug}
              name={college.name}
            />
          </div>

          {/* Quick Fact Summary */}
          <dl className="bg-white border border-slate-200 rounded-lg p-6 grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
            <div>
              <dt className="text-xs text-slate-500">Annual Fee Info</dt>
              <dd className="font-bold text-[#102A56] mt-0.5 tabular-nums">
                {college.annualFeeDisplay}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Statutory Approval</dt>
              <dd className="font-semibold text-slate-800 mt-0.5">{college.approval}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Accreditation</dt>
              <dd className="font-semibold text-slate-800 mt-0.5">
                {college.accreditation}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Location</dt>
              <dd className="font-semibold text-slate-800 mt-0.5">
                {college.city}, {college.state}, {college.country}
              </dd>
            </div>
          </dl>

          {/* Detailed Sections */}
          <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200">
            {detailBlocks.map((b) =>
              b.content ? (
                <section key={b.title} className="p-6 space-y-2">
                  <h2 className="text-lg font-bold text-[#102A56]">{b.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{b.content}</p>
                </section>
              ) : null,
            )}

            <section className="p-6 space-y-3">
              <h2 className="text-lg font-bold text-[#102A56]">
                Official Website & Contact Desk
              </h2>
              <div className="space-y-2 text-sm text-slate-700">
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#2563EB]" />
                  <span>
                    Rudra Campus Helpline:{' '}
                    <a
                      href={BRAND.helpline1Href}
                      className="font-semibold text-[#102A56] hover:underline tabular-nums"
                    >
                      {BRAND.helpline1Display}
                    </a>{' '}
                    /{' '}
                    <a
                      href={BRAND.helpline2Href}
                      className="font-semibold text-[#102A56] hover:underline tabular-nums"
                    >
                      {BRAND.helpline2Display}
                    </a>
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#2563EB]" />
                  <span>{college.contactEmail || BRAND.email}</span>
                </p>
                {college.officialWebsite ? (
                  <a
                    href={college.officialWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#2563EB] font-medium hover:underline"
                  >
                    <span>Visit Official Website</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <p className="text-xs text-slate-500">
                    Official website link awaiting verification for this sample listing.
                  </p>
                )}
              </div>
            </section>
          </div>
        </div>

        {/* Sticky Enquiry Form */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <EnquiryForm
            compact
            defaultCourse={college.category}
            defaultCollege={college.name}
            heading={`Enquire About ${college.shortCode}`}
          />
        </div>
      </div>
    </div>
  );
}
