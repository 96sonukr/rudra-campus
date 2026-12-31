import { desc, eq } from 'drizzle-orm';
import { NextResponse } from 'next/server';
import { db } from '@/src/db/index.ts';
import { articles } from '@/src/db/schema.ts';
import { ensureDatabaseSeeded } from '@/src/db/seed.ts';

export async function GET() {
  try {
    await ensureDatabaseSeeded();
    const rows = await db
      .select()
      .from(articles)
      .where(eq(articles.isPublished, true))
      .orderBy(desc(articles.id));
    return NextResponse.json({ articles: rows });
  } catch (error) {
    console.error('GET /api/articles failed:', error);
    return NextResponse.json(
      { error: 'Unable to load articles.' },
      { status: 500 },
    );
  }
}
