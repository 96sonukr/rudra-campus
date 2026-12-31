import { and, eq } from 'drizzle-orm';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/src/db/index.ts';
import { savedColleges } from '@/src/db/schema.ts';
import { requireAuthenticatedUser } from '@/src/lib/auth-server.ts';

const SaveSchema = z.object({
  collegeId: z.number().int().positive(),
});

export async function POST(req: NextRequest) {
  try {
    const session = await requireAuthenticatedUser(req);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const parsed = SaveSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid college ID.' }, { status: 400 });
    }

    await db
      .insert(savedColleges)
      .values({ userId: session.user.id, collegeId: parsed.data.collegeId })
      .onConflictDoNothing();

    return NextResponse.json({ saved: true });
  } catch (error) {
    console.error('POST /api/student/saved failed:', error);
    return NextResponse.json({ error: 'Unable to save college.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const session = await requireAuthenticatedUser(req);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const collegeIdParam = Number.parseInt(
      req.nextUrl.searchParams.get('collegeId') ?? '',
      10,
    );
    if (!Number.isFinite(collegeIdParam) || collegeIdParam <= 0) {
      return NextResponse.json({ error: 'Invalid college ID.' }, { status: 400 });
    }

    await db
      .delete(savedColleges)
      .where(
        and(
          eq(savedColleges.userId, session.user.id),
          eq(savedColleges.collegeId, collegeIdParam),
        ),
      );

    return NextResponse.json({ removed: true });
  } catch (error) {
    console.error('DELETE /api/student/saved failed:', error);
    return NextResponse.json({ error: 'Unable to remove college.' }, { status: 500 });
  }
}
