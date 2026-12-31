import { eq, ilike, or } from 'drizzle-orm';
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/src/db/index.ts';
import { colleges, courses } from '@/src/db/schema.ts';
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
      .from(courses)
      .where(eq(courses.slug, slug))
      .limit(1);

    if (!rows[0]) {
      return NextResponse.json({ error: 'Course not found.' }, { status: 404 });
    }

    const course = rows[0];
    const relatedColleges = await db
      .select()
      .from(colleges)
      .where(
        or(
          ilike(colleges.category, `%${course.stream}%`),
          ilike(colleges.coursesSummary, `%${course.shortName.split(' ')[0]}%`),
        ),
      )
      .limit(6);

    return NextResponse.json({ course, relatedColleges });
  } catch (error) {
    console.error('GET /api/courses/[slug] failed:', error);
    return NextResponse.json(
      { error: 'Unable to load course details.' },
      { status: 500 },
    );
  }
}
