import { Suspense } from 'react';
import { asc, desc } from 'drizzle-orm';
import type { Metadata } from 'next';
import { db } from '@/src/db/index.ts';
import { colleges } from '@/src/db/schema.ts';
import { ensureDatabaseSeeded } from '@/src/db/seed.ts';
import { PageHeader } from '@/components/PageHeader';
import { CollegeDirectoryClient } from '@/components/CollegeDirectoryClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Explore Colleges & Universities – Rudra Campus',
  description:
    'Search and filter colleges by state, city, course, fee range, government/private type, accreditation, and admission status.',
};

export default async function CollegesPage() {
  await ensureDatabaseSeeded();
  const initialColleges = await db
    .select()
    .from(colleges)
    .orderBy(desc(colleges.isFeatured), asc(colleges.name));

  return (
    <div className="bg-[#F5F8FC] min-h-screen">
      <PageHeader
        breadcrumb="Explore Colleges"
        title="Explore Colleges & Universities"
        subtitle="Filter clearly labelled sample institutions across Indian states and study abroad destinations. Always verify final approvals and fee schedules on official portals."
      />
      <Suspense fallback={<div className="max-w-7xl mx-auto p-10 text-sm text-slate-500">Loading directory…</div>}>
        <CollegeDirectoryClient initialColleges={initialColleges} />
      </Suspense>
    </div>
  );
}
