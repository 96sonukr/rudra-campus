import { eq } from 'drizzle-orm';
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/src/db/index.ts';
import { colleges } from '@/src/db/schema.ts';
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
      .from(colleges)
      .where(eq(colleges.slug, slug))
      .limit(1);

    if (!rows[0]) {
      return NextResponse.json({ error: 'College not found.' }, { status: 404 });
    }
    return NextResponse.json({ college: rows[0] });
  } catch (error) {
    console.error('GET /api/colleges/[slug] failed:', error);
    return NextResponse.json(
      { error: 'Unable to load college details.' },
      { status: 500 },
    );
  }
}
