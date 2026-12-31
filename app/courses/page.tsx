import Link from 'next/link';
import { asc, desc } from 'drizzle-orm';
import type { Metadata } from 'next';
import { ArrowRight, Clock } from 'lucide-react';
import { db } from '@/src/db/index.ts';
import { courses } from '@/src/db/schema.ts';
import { ensureDatabaseSeeded } from '@/src/db/seed.ts';
import { PageHeader } from '@/components/PageHeader';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Courses Directory – Rudra Campus',
  description:
    'Explore Engineering, Medical, Nursing, Pharmacy, Paramedical, Management, BCA/MCA, Law, Agriculture, Hotel Management, Diploma & Study Abroad programs.',
};

export default async function CoursesPage() {
  await ensureDatabaseSeeded();
  const rows = await db
    .select()
    .from(courses)
    .orderBy(desc(courses.isPopular), asc(courses.stream), asc(courses.title));

  return (
    <div className="bg-[#F5F8FC] min-h-screen pb-20">
      <PageHeader
        breadcrumb="Courses"
        title="Academic Courses & Degree Guides"
        subtitle="Understand eligibility, duration, entrance exams, admission processes, and realistic career paths across every major stream."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rows.map((course) => (
            <article
              key={course.id}
              className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col hover:border-[#2563EB] transition-colors"
            >
              <p className="text-xs font-medium text-[#2563EB] mb-1.5">
                {course.stream} · {course.level}
              </p>
              <h2 className="text-lg font-bold text-[#102A56] mb-2">
                <Link
                  href={`/courses/${course.slug}`}
                  className="hover:text-[#2563EB] transition-colors"
                >
                  {course.title}
                </Link>
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 mb-4 flex-1">
                {course.overview}
              </p>
              <div className="pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
                <p className="flex items-center gap-1.5 font-medium text-slate-800">
                  <Clock className="w-3.5 h-3.5 text-[#D6AD60]" />
                  <span>{course.duration}</span>
                </p>
                <p className="line-clamp-1">
                  <span className="text-slate-400">Exams:</span> {course.entranceExams}
                </p>
                <Link
                  href={`/courses/${course.slug}`}
                  className="pt-1 inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:underline"
                >
                  <span>View complete course guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
