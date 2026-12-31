import { eq } from 'drizzle-orm';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/src/db/index.ts';
import { articles, scholarships, seoPages, testimonials } from '@/src/db/schema.ts';
import { requireAdminUser, safeUrl } from '@/src/lib/auth-server.ts';

const ScholarshipSchema = z.object({
  kind: z.literal('scholarship'),
  slug: z.string().trim().min(2).max(160).regex(/^[a-z0-9-]+$/),
  title: z.string().trim().min(2).max(180),
  provider: z.string().trim().min(2).max(160),
  category: z.string().trim().min(2).max(80),
  eligibility: z.string().trim().min(4).max(1500),
  amountInfo: z.string().trim().min(2).max(300),
  deadlineInfo: z.string().trim().min(2).max(200),
  applicationGuidance: z.string().trim().min(4).max(1500),
  officialPortal: z.string().trim().max(300).optional().default(''),
});

const ArticleSchema = z.object({
  kind: z.literal('article'),
  slug: z.string().trim().min(2).max(160).regex(/^[a-z0-9-]+$/),
  title: z.string().trim().min(4).max(200),
  category: z.string().trim().min(2).max(80),
  summary: z.string().trim().min(10).max(500),
  content: z.string().trim().min(20).max(15000),
  author: z.string().trim().min(2).max(120).default('Rudra Campus Editorial Desk'),
  publishedDate: z.string().trim().min(2).max(60),
  readTime: z.string().trim().min(2).max(40).default('4 min read'),
  imageUrl: z.string().trim().max(500).optional().default(''),
});

const TestimonialSchema = z.object({
  kind: z.literal('testimonial'),
  studentName: z.string().trim().min(2).max(120),
  program: z.string().trim().min(2).max(120),
  institution: z.string().trim().min(2).max(180),
  quote: z.string().trim().min(10).max(1000),
  verifiedPermission: z.boolean(),
  isPublished: z.boolean(),
});

const SeoSchema = z.object({
  kind: z.literal('seo'),
  pagePath: z.string().trim().min(1).max(120),
  title: z.string().trim().min(4).max(160),
  metaDescription: z.string().trim().min(10).max(320),
});

const ContentUnion = z.discriminatedUnion('kind', [
  ScholarshipSchema,
  ArticleSchema,
  TestimonialSchema,
  SeoSchema,
]);

export async function POST(req: NextRequest) {
  try {
    const session = await requireAdminUser(req);
    if (!session) {
      return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
    }
    const parsed = ContentUnion.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Invalid payload.' },
        { status: 400 },
      );
    }

    const d = parsed.data;
    if (d.kind === 'scholarship') {
      const inserted = await db
        .insert(scholarships)
        .values({
          slug: d.slug,
          title: d.title,
          provider: d.provider,
          category: d.category,
          eligibility: d.eligibility,
          amountInfo: d.amountInfo,
          deadlineInfo: d.deadlineInfo,
          applicationGuidance: d.applicationGuidance,
          officialPortal: safeUrl(d.officialPortal),
        })
        .returning();
      return NextResponse.json({ item: inserted[0] }, { status: 201 });
    }
    if (d.kind === 'article') {
      const inserted = await db
        .insert(articles)
        .values({
          slug: d.slug,
          title: d.title,
          category: d.category,
          summary: d.summary,
          content: d.content,
          author: d.author,
          publishedDate: d.publishedDate,
          readTime: d.readTime,
          imageUrl: safeUrl(d.imageUrl),
          isPublished: true,
        })
        .returning();
      return NextResponse.json({ item: inserted[0] }, { status: 201 });
    }
    if (d.kind === 'testimonial') {
      const inserted = await db
        .insert(testimonials)
        .values({
          studentName: d.studentName,
          program: d.program,
          institution: d.institution,
          quote: d.quote,
          verifiedPermission: d.verifiedPermission,
          isPublished: d.verifiedPermission ? d.isPublished : false,
        })
        .returning();
      return NextResponse.json({ item: inserted[0] }, { status: 201 });
    }
    const upserted = await db
      .insert(seoPages)
      .values({
        pagePath: d.pagePath,
        title: d.title,
        metaDescription: d.metaDescription,
      })
      .onConflictDoUpdate({
        target: seoPages.pagePath,
        set: {
          title: d.title,
          metaDescription: d.metaDescription,
          updatedAt: new Date(),
        },
      })
      .returning();
    return NextResponse.json({ item: upserted[0] }, { status: 201 });
  } catch (error) {
    console.error('POST /api/admin/content failed:', error);
    return NextResponse.json({ error: 'Unable to save content item.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const session = await requireAdminUser(req);
    if (!session) {
      return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
    }
    const kind = req.nextUrl.searchParams.get('kind');
    const id = Number.parseInt(req.nextUrl.searchParams.get('id') ?? '', 10);
    if (!Number.isFinite(id) || id <= 0) {
      return NextResponse.json({ error: 'Invalid ID.' }, { status: 400 });
    }

    if (kind === 'scholarship') {
      await db.delete(scholarships).where(eq(scholarships.id, id));
    } else if (kind === 'article') {
      await db.delete(articles).where(eq(articles.id, id));
    } else if (kind === 'testimonial') {
      await db.delete(testimonials).where(eq(testimonials.id, id));
    } else if (kind === 'seo') {
      await db.delete(seoPages).where(eq(seoPages.id, id));
    } else {
      return NextResponse.json({ error: 'Unsupported content type.' }, { status: 400 });
    }
    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error('DELETE /api/admin/content failed:', error);
    return NextResponse.json({ error: 'Unable to delete item.' }, { status: 500 });
  }
}
