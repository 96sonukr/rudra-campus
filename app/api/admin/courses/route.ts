import { eq } from 'drizzle-orm';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/src/db/index.ts';
import { courses } from '@/src/db/schema.ts';
import { requireAdminUser } from '@/src/lib/auth-server.ts';

const CourseSchema = z.object({
  id: z.number().int().positive().optional(),
  slug: z.string().trim().min(2).max(160).regex(/^[a-z0-9-]+$/),
  stream: z.string().trim().min(2).max(80),
  title: z.string().trim().min(2).max(180),
  shortName: z.string().trim().min(2).max(80),
  level: z.string().trim().min(2).max(40),
  duration: z.string().trim().min(2).max(80),
  overview: z.string().trim().min(10).max(3000),
  eligibility: z.string().trim().min(4).max(1500),
  admissionProcess: z.string().trim().min(4).max(1500),
  entranceExams: z.string().trim().max(500).default(''),
  careerOpportunities: z.string().trim().max(1500).default(''),
  isPopular: z.boolean().default(false),
});

export async function POST(req: NextRequest) {
  try {
    const session = await requireAdminUser(req);
    if (!session) {
      return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
    }
    const parsed = CourseSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Invalid course fields.' },
        { status: 400 },
      );
    }
    const { id: _ignore, ...rest } = parsed.data;
    const inserted = await db.insert(courses).values(rest).returning();
    return NextResponse.json({ course: inserted[0] }, { status: 201 });
  } catch (error) {
    console.error('POST /api/admin/courses failed:', error);
    return NextResponse.json(
      { error: 'Unable to create course.' },
      { status: 500 },
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const session = await requireAdminUser(req);
    if (!session) {
      return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
    }
    const id = Number.parseInt(req.nextUrl.searchParams.get('id') ?? '', 10);
    if (!Number.isFinite(id) || id <= 0) {
      return NextResponse.json({ error: 'Invalid course ID.' }, { status: 400 });
    }
    await db.delete(courses).where(eq(courses.id, id));
    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error('DELETE /api/admin/courses failed:', error);
    return NextResponse.json(
      { error: 'Unable to delete course.' },
      { status: 500 },
    );
  }
}
