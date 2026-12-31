import Link from 'next/link';
import { notFound } from 'next/navigation';
import { eq } from 'drizzle-orm';
import { ArrowLeft, Phone } from 'lucide-react';
import { db } from '@/src/db/index.ts';
import { articles } from '@/src/db/schema.ts';
import { ensureDatabaseSeeded } from '@/src/db/seed.ts';
import { BRAND } from '@/src/lib/constants';
import { CampusImage } from '@/components/CampusImage';

export const dynamic = 'force-dynamic';

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await ensureDatabaseSeeded();
  const { slug } = await params;

  const rows = await db
    .select()
    .from(articles)
    .where(eq(articles.slug, slug))
    .limit(1);

  const art = rows[0];
  if (!art || !art.isPublished) notFound();

  const paragraphs = art.content
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="bg-[#F5F8FC] min-h-screen pb-20">
      <section className="bg-[#102A56] text-white py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Link
            href="/articles"
            className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Education Articles</span>
          </Link>
          <p className="text-xs text-[#D6AD60] font-medium">
            {art.category} · {art.publishedDate} · {art.readTime}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{art.title}</h1>
          <p className="text-sm text-slate-300">By {art.author}</p>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          {art.imageUrl && (
            <div className="h-64 sm:h-80 overflow-hidden bg-[#102A56]">
              <CampusImage
                src={art.imageUrl}
                alt={art.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <div className="p-6 sm:p-10 space-y-5 text-base text-slate-700 leading-relaxed">
            <p className="text-lg font-medium text-[#102A56]">{art.summary}</p>
            <hr className="border-slate-200" />
            {paragraphs.map((para, i) => (
              <p key={i} className="whitespace-pre-line">
                {para}
              </p>
            ))}
          </div>

          <div className="bg-[#F5F8FC] border-t border-slate-200 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-bold text-[#102A56]">
                Have questions about your admission timeline?
              </p>
              <p className="text-xs text-slate-600">
                Call our counsellors on {BRAND.helpline1Display} or {BRAND.helpline2Display}.
              </p>
            </div>
            <a
              href={BRAND.helpline1Href}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[#102A56] text-white rounded-md hover:bg-[#2563EB] whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#D6AD60]" />
              <span>Call {BRAND.helpline1}</span>
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
