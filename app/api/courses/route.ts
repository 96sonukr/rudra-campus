import { and, asc, desc, ilike, or, type SQL } from 'drizzle-orm';
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/src/db/index.ts';
import { courses } from '@/src/db/schema.ts';
import { ensureDatabaseSeeded } from '@/src/db/seed.ts';

export async function GET(req: NextRequest) {
  try {
    await ensureDatabaseSeeded();
    const sp = req.nextUrl.searchParams;
    const q = sp.get('q')?.trim() ?? '';
    const stream = sp.get('stream')?.trim() ?? '';
    const level = sp.get('level')?.trim() ?? '';

    const conditions: SQL[] = [];
    if (q) {
      const pattern = `%${q}%`;
      const cond = or(
        ilike(courses.title, pattern),
        ilike(courses.shortName, pattern),
        ilike(courses.stream, pattern),
        ilike(courses.overview, pattern),
      );
      if (cond) conditions.push(cond);
    }
    if (stream && stream !== 'All') conditions.push(ilike(courses.stream, stream));
    if (level && level !== 'All') conditions.push(ilike(courses.level, level));

    const rows =
      conditions.length > 0
        ? await db
            .select()
            .from(courses)
            .where(and(...conditions))
            .orderBy(desc(courses.isPopular), asc(courses.stream))
        : await db
            .select()
            .from(courses)
            .orderBy(desc(courses.isPopular), asc(courses.stream));

    return NextResponse.json({ courses: rows });
  } catch (error) {
    console.error('GET /api/courses failed:', error);
    return NextResponse.json({ error: 'Unable to load courses.' }, { status: 500 });
  }
}
