import Link from 'next/link';
import { notFound } from 'next/navigation';
import { eq, ilike, or } from 'drizzle-orm';
import { ArrowLeft, Clock, MessageCircle, Phone } from 'lucide-react';
import { db } from '@/src/db/index.ts';
import { colleges, courses } from '@/src/db/schema.ts';
import { ensureDatabaseSeeded } from '@/src/db/seed.ts';
import { BRAND } from '@/src/lib/constants';
import { CollegeCard } from '@/components/CollegeCard';
import { EnquiryForm } from '@/components/EnquiryForm';
import { FaqAccordion } from '@/components/FaqAccordion';

export const dynamic = 'force-dynamic';

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await ensureDatabaseSeeded();
  const { slug } = await params;

  const rows = await db
    .select()
    .from(courses)
    .where(eq(courses.slug, slug))
    .limit(1);

  const course = rows[0];
  if (!course) notFound();

  const relatedColleges = await db
    .select()
    .from(colleges)
    .where(
      or(
        ilike(colleges.category, `%${course.stream}%`),
        ilike(colleges.coursesSummary, `%${course.shortName.split(' ')[0]}%`),
      ),
    )
    .limit(6);

  let faqs: { q: string; a: string }[] = [];
  try {
    const parsed = JSON.parse(course.faqsJson);
    if (Array.isArray(parsed)) faqs = parsed;
  } catch {
    faqs = [];
  }

  return (
    <div className="bg-[#F5F8FC] min-h-screen pb-20">
      <section className="bg-[#102A56] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Courses</span>
          </Link>
          <p className="text-xs font-semibold text-[#D6AD60]">
            {course.stream} · {course.level}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight max-w-3xl">
            {course.title}
          </h1>
          <p className="flex items-center gap-2 text-sm text-slate-200">
            <Clock className="w-4 h-4 text-[#D6AD60]" />
            <span>Duration: {course.duration}</span>
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200">
            {[
              { title: 'Course Overview', body: course.overview },
              { title: 'Eligibility Criteria', body: course.eligibility },
              { title: 'Duration & Structure', body: course.duration },
              { title: 'Admission Process', body: course.admissionProcess },
              { title: 'Key Entrance Exams', body: course.entranceExams },
              { title: 'Career Opportunities', body: course.careerOpportunities },
            ].map((sec) => (
              <section key={sec.title} className="p-6 space-y-2">
                <h2 className="text-lg font-bold text-[#102A56]">{sec.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{sec.body}</p>
              </section>
            ))}
          </div>

          {/* Helpline Callout on Course Detail */}
          <div className="bg-[#102A56] text-white rounded-lg p-6 space-y-4">
            <h2 className="text-lg font-bold">
              Need Guidance for {course.shortName} Admissions?
            </h2>
            <p className="text-sm text-slate-200">
              Speak directly with a counsellor to check your eligibility, state counselling
              rounds, and scholarship options.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={BRAND.helpline1Href}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold bg-[#D6AD60] text-[#102A56] rounded-md tabular-nums"
              >
                <Phone className="w-4 h-4" />
                <span>{BRAND.helpline1Display}</span>
              </a>
              <a
                href={BRAND.helpline2Href}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold border border-white/30 text-white rounded-md tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#D6AD60]" />
                <span>{BRAND.helpline2Display}</span>
              </a>
              <a
                href={`${BRAND.whatsappHref}%20Course:%20${encodeURIComponent(course.shortName)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[#15803D] text-white rounded-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {faqs.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#102A56]">
                Frequently Asked Questions
              </h2>
              <FaqAccordion items={faqs} />
            </div>
          )}
        </div>

        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <EnquiryForm
            compact
            defaultCourse={course.stream}
            heading={`Get ${course.shortName} Counselling`}
          />
        </div>
      </div>

      {relatedColleges.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 space-y-6">
          <h2 className="text-2xl font-bold text-[#102A56]">
            Related Sample Colleges for {course.stream}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedColleges.map((c) => (
              <CollegeCard key={c.id} college={c} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
