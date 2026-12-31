import { eq } from 'drizzle-orm';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/src/db/index.ts';
import { colleges } from '@/src/db/schema.ts';
import { requireAdminUser, safeUrl } from '@/src/lib/auth-server.ts';

const CollegeSchema = z.object({
  id: z.number().int().positive().optional(),
  slug: z.string().trim().min(2).max(160).regex(/^[a-z0-9-]+$/),
  name: z.string().trim().min(2).max(180),
  shortCode: z.string().trim().min(1).max(10).default('RC'),
  type: z.enum(['Government', 'Private', 'Deemed']),
  universityType: z.string().trim().min(2).max(80),
  state: z.string().trim().min(2).max(80),
  city: z.string().trim().min(2).max(80),
  country: z.string().trim().min(2).max(80).default('India'),
  isStudyAbroad: z.boolean().default(false),
  address: z.string().trim().max(300).default(''),
  category: z.string().trim().min(2).max(80),
  coursesSummary: z.string().trim().min(2).max(300),
  annualFeeDisplay: z.string().trim().min(2).max(120),
  annualFeeNumeric: z.number().int().min(0).default(0),
  accreditation: z.string().trim().max(160).default('Awaiting Official Verification'),
  approval: z.string().trim().max(160).default('Awaiting Official Verification'),
  admissionStatus: z.string().trim().max(80).default('Enquiry Open'),
  verificationStatus: z
    .string()
    .trim()
    .max(120)
    .default('Demo Data — Verify Official Notice'),
  imageUrl: z.string().trim().max(500).default(''),
  about: z.string().trim().min(10).max(4000),
  eligibility: z.string().trim().max(1000).default(''),
  admissionProcess: z.string().trim().max(1000).default(''),
  infrastructure: z.string().trim().max(1000).default(''),
  facilities: z.string().trim().max(1000).default(''),
  hostelInfo: z.string().trim().max(1000).default(''),
  officialWebsite: z.string().trim().max(300).default(''),
  contactEmail: z.string().trim().max(160).default(''),
  contactPhone: z.string().trim().max(40).default(''),
  isFeatured: z.boolean().default(false),
});

export async function POST(req: NextRequest) {
  try {
    const session = await requireAdminUser(req);
    if (!session) {
      return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
    }
    const parsed = CollegeSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Invalid college fields.' },
        { status: 400 },
      );
    }

    const { id: _ignore, officialWebsite, imageUrl, ...rest } = parsed.data;
    const inserted = await db
      .insert(colleges)
      .values({
        ...rest,
        officialWebsite: safeUrl(officialWebsite),
        imageUrl: safeUrl(imageUrl),
      })
      .returning();

    return NextResponse.json({ college: inserted[0] }, { status: 201 });
  } catch (error) {
    console.error('POST /api/admin/colleges failed:', error);
    return NextResponse.json(
      { error: 'Unable to save college (slug may already exist).' },
      { status: 500 },
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await requireAdminUser(req);
    if (!session) {
      return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
    }
    const parsed = CollegeSchema.safeParse(await req.json());
    if (!parsed.success || !parsed.data.id) {
      return NextResponse.json({ error: 'Invalid college update.' }, { status: 400 });
    }
    const { id, officialWebsite, imageUrl, ...rest } = parsed.data;
    const updated = await db
      .update(colleges)
      .set({
        ...rest,
        officialWebsite: safeUrl(officialWebsite),
        imageUrl: safeUrl(imageUrl),
      })
      .where(eq(colleges.id, id))
      .returning();

    return NextResponse.json({ college: updated[0] });
  } catch (error) {
    console.error('PUT /api/admin/colleges failed:', error);
    return NextResponse.json(
      { error: 'Unable to update college.' },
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
      return NextResponse.json({ error: 'Invalid college ID.' }, { status: 400 });
    }
    await db.delete(colleges).where(eq(colleges.id, id));
    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error('DELETE /api/admin/colleges failed:', error);
    return NextResponse.json(
      { error: 'Unable to delete college.' },
      { status: 500 },
    );
  }
}
