import { eq } from 'drizzle-orm';
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/src/db/index.ts';
import { articles } from '@/src/db/schema.ts';
import { ensureDatabaseSeeded } from '@/src/db/seed.ts';

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  try {
    await ensureDatabaseSeeded();
    const { slug } = await context.params;
    const rows = await db
      .select()
      .from(articles)
      .where(eq(articles.slug, slug))
      .limit(1);

    if (!rows[0] || !rows[0].isPublished) {
      return NextResponse.json({ error: 'Article not found.' }, { status: 404 });
    }
    return NextResponse.json({ article: rows[0] });
  } catch (error) {
    console.error('GET /api/articles/[slug] failed:', error);
    return NextResponse.json({ error: 'Unable to load article.' }, { status: 500 });
  }
}
