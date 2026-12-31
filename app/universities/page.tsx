import Link from 'next/link';
import { asc } from 'drizzle-orm';
import type { Metadata } from 'next';
import { db } from '@/src/db/index.ts';
import { colleges } from '@/src/db/schema.ts';
import { ensureDatabaseSeeded } from '@/src/db/seed.ts';
import { PageHeader } from '@/components/PageHeader';
import { CollegeCard } from '@/components/CollegeCard';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Universities Directory – Rudra Campus',
  description:
    'Browse State, Private, Deemed, Autonomous, and International universities listed on Rudra Campus.',
};

export default async function UniversitiesPage() {
  await ensureDatabaseSeeded();
  const rows = await db.select().from(colleges).orderBy(asc(colleges.universityType), asc(colleges.name));

  const grouped = new Map<string, typeof rows>();
  for (const r of rows) {
    const list = grouped.get(r.universityType) ?? [];
    list.push(r);
    grouped.set(r.universityType, list);
  }

  return (
    <div className="bg-[#F5F8FC] min-h-screen pb-20">
      <PageHeader
        breadcrumb="Universities"
        title="Universities by Classification"
        subtitle="Explore Government State Universities, Private Universities, Deemed Universities, Autonomous Institutes, and International University pathways."
        action={
          <Link
            href="/colleges"
            className="inline-block px-4 py-2.5 text-sm font-semibold bg-[#2563EB] text-white rounded-md hover:bg-blue-700"
          >
            Open Filter Directory
          </Link>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {Array.from(grouped.entries()).map(([uniType, items]) => (
          <section key={uniType} className="space-y-6">
            <div className="flex items-end justify-between border-b border-slate-200 pb-3">
              <h2 className="text-2xl font-bold text-[#102A56]">{uniType}</h2>
              <span className="text-xs text-slate-500 tabular-nums">
                {items.length} sample {items.length === 1 ? 'listing' : 'listings'}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((college) => (
                <CollegeCard key={college.id} college={college} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
