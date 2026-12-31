import { and, desc, eq, gte, or } from 'drizzle-orm';
import { randomInt } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/src/db/index.ts';
import { enquiries } from '@/src/db/schema.ts';
import { getOrCreateAppUser, verifyBearerRequest } from '@/src/lib/auth-server.ts';

const EnquirySchema = z.object({
  studentName: z.string().trim().min(2, 'Please enter your full name.').max(120),
  mobile: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number.'),
  email: z.string().trim().email('Enter a valid email address.').max(160),
  state: z.string().trim().min(2, 'Please select your state.').max(80),
  city: z.string().trim().min(2, 'Please enter your city.').max(80),
  qualification: z.string().trim().min(2, 'Select your current qualification.').max(120),
  interestedCourse: z.string().trim().min(2, 'Select an interested course.').max(140),
  preferredCollege: z.string().trim().max(180).optional().default(''),
  admissionSession: z.string().trim().min(2, 'Select an admission session.').max(80),
  message: z.string().trim().max(1200).optional().default(''),
  consentGiven: z.literal(true, {
    message: 'Please accept the counselling consent checkbox.',
  }),
});

export async function POST(req: NextRequest) {
  try {
    const raw = await req.json();
    const parsed = EnquirySchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message ?? 'Please check the form fields.',
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const data = parsed.data;
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    const existingDuplicate = await db
      .select({ leadId: enquiries.leadId, createdAt: enquiries.createdAt })
      .from(enquiries)
      .where(
        and(
          eq(enquiries.interestedCourse, data.interestedCourse),
          gte(enquiries.createdAt, thirtyDaysAgo),
          or(eq(enquiries.mobile, data.mobile), eq(enquiries.email, data.email)),
        ),
      )
      .orderBy(desc(enquiries.createdAt))
      .limit(1);

    let linkedUserId: number | null = null;
    const decoded = await verifyBearerRequest(req);
    if (decoded) {
      const appUser = await getOrCreateAppUser(decoded);
      linkedUserId = appUser.id;
    }

    const leadId = `RC-${new Date().getFullYear()}-${String(randomInt(100000, 999999))}`;
    const isDuplicate = Boolean(existingDuplicate[0]);

    const inserted = await db
      .insert(enquiries)
      .values({
        leadId,
        userId: linkedUserId,
        studentName: data.studentName,
        mobile: data.mobile,
        email: data.email.toLowerCase(),
        state: data.state,
        city: data.city,
        qualification: data.qualification,
        interestedCourse: data.interestedCourse,
        preferredCollege: data.preferredCollege ?? '',
        admissionSession: data.admissionSession,
        message: data.message ?? '',
        status: 'New',
        duplicateFlag: isDuplicate,
        consentGiven: true,
      })
      .returning({
        id: enquiries.id,
        leadId: enquiries.leadId,
        status: enquiries.status,
        duplicateFlag: enquiries.duplicateFlag,
        createdAt: enquiries.createdAt,
      });

    return NextResponse.json(
      {
        enquiry: inserted[0],
        previousLeadId: existingDuplicate[0]?.leadId ?? null,
        message: isDuplicate
          ? `We received your updated enquiry. Note: a recent enquiry (${existingDuplicate[0].leadId}) exists for the same course.`
          : 'Your admission enquiry has been submitted successfully.',
      },
      { status: 201 },
    );
  } catch (error) {
    console.error('POST /api/enquiries failed:', error);
    return NextResponse.json(
      { error: 'Unable to submit enquiry right now. Please call 9693902085.' },
      { status: 500 },
    );
  }
}
