import { desc, eq, or } from 'drizzle-orm';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/src/db/index.ts';
import { colleges, enquiries, savedColleges, users } from '@/src/db/schema.ts';
import { requireAuthenticatedUser } from '@/src/lib/auth-server.ts';

const ProfileUpdateSchema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z.string().trim().max(20).optional().default(''),
  state: z.string().trim().max(80).optional().default(''),
  city: z.string().trim().max(80).optional().default(''),
  qualification: z.string().trim().max(120).optional().default(''),
});

export async function GET(req: NextRequest) {
  try {
    const session = await requireAuthenticatedUser(req);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { user } = session;

    const myEnquiries = await db
      .select()
      .from(enquiries)
      .where(
        or(
          eq(enquiries.userId, user.id),
          eq(enquiries.email, user.email.toLowerCase()),
        ),
      )
      .orderBy(desc(enquiries.createdAt));

    const mySaved = await db
      .select({
        savedId: savedColleges.id,
        savedAt: savedColleges.createdAt,
        college: colleges,
      })
      .from(savedColleges)
      .innerJoin(colleges, eq(savedColleges.collegeId, colleges.id))
      .where(eq(savedColleges.userId, user.id))
      .orderBy(desc(savedColleges.createdAt));

    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        phone: user.phone,
        state: user.state,
        city: user.city,
        qualification: user.qualification,
        role: user.role,
      },
      enquiries: myEnquiries,
      savedColleges: mySaved.map((s) => s.college),
    });
  } catch (error) {
    console.error('GET /api/student/me failed:', error);
    return NextResponse.json(
      { error: 'Unable to load student profile.' },
      { status: 500 },
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await requireAuthenticatedUser(req);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const raw = await req.json();
    const parsed = ProfileUpdateSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Invalid profile data.' },
        { status: 400 },
      );
    }

    const updated = await db
      .update(users)
      .set({
        name: parsed.data.name,
        phone: parsed.data.phone ?? '',
        state: parsed.data.state ?? '',
        city: parsed.data.city ?? '',
        qualification: parsed.data.qualification ?? '',
        updatedAt: new Date(),
      })
      .where(eq(users.id, session.user.id))
      .returning({
        id: users.id,
        email: users.email,
        name: users.name,
        phone: users.phone,
        state: users.state,
        city: users.city,
        qualification: users.qualification,
        role: users.role,
      });

    return NextResponse.json({ user: updated[0] });
  } catch (error) {
    console.error('PUT /api/student/me failed:', error);
    return NextResponse.json(
      { error: 'Unable to update profile.' },
      { status: 500 },
    );
  }
}
