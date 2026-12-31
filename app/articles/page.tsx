import Link from 'next/link';
import { desc, eq } from 'drizzle-orm';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { db } from '@/src/db/index.ts';
import { articles } from '@/src/db/schema.ts';
import { ensureDatabaseSeeded } from '@/src/db/seed.ts';
import { PageHeader } from '@/components/PageHeader';
import { CampusImage } from '@/components/CampusImage';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Education Articles & Admission Guides – Rudra Campus',
  description:
    'Read practical admission checklists, Class 10th/12th career comparisons, MBBS compliance facts, and scholarship guides.',
};

export default async function ArticlesPage() {
  await ensureDatabaseSeeded();
  const rows = await db
    .select()
    .from(articles)
    .where(eq(articles.isPublished, true))
    .orderBy(desc(articles.id));

  return (
    <div className="bg-[#F5F8FC] min-h-screen pb-20">
      <PageHeader
        breadcrumb="Education Articles"
        title="Education News & Admission Guides"
        subtitle="Clear, practical reading for students and parents preparing for college admissions and scholarships."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        {rows.map((art) => (
          <article
            key={art.id}
            className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col hover:border-[#2563EB]/50 transition-colors"
          >
            <div className="h-52 overflow-hidden bg-[#102A56]">
              <CampusImage
                src={art.imageUrl}
                alt={art.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col space-y-3">
              <p className="text-xs text-slate-500">
                {art.category} · {art.publishedDate} · {art.readTime}
              </p>
              <h2 className="text-xl font-bold text-[#102A56]">
                <Link href={`/articles/${art.slug}`} className="hover:text-[#2563EB]">
                  {art.title}
                </Link>
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed flex-1">
                {art.summary}
              </p>
              <Link
                href={`/articles/${art.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline pt-1"
              >
                <span>Read complete article</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
