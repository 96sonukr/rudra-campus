import { asc } from 'drizzle-orm';
import { NextResponse } from 'next/server';
import { db } from '@/src/db/index.ts';
import { scholarships } from '@/src/db/schema.ts';
import { ensureDatabaseSeeded } from '@/src/db/seed.ts';

export async function GET() {
  try {
    await ensureDatabaseSeeded();
    const rows = await db.select().from(scholarships).orderBy(asc(scholarships.id));
    return NextResponse.json({ scholarships: rows });
  } catch (error) {
    console.error('GET /api/scholarships failed:', error);
    return NextResponse.json(
      { error: 'Unable to load scholarships.' },
      { status: 500 },
    );
  }
}
