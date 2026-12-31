import { desc, eq } from 'drizzle-orm';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/src/db/index.ts';
import { enquiries } from '@/src/db/schema.ts';
import { requireAdminUser, sanitizeCsvCell } from '@/src/lib/auth-server.ts';
import { LEAD_STATUSES } from '@/src/lib/constants.ts';

const UpdateLeadSchema = z.object({
  id: z.number().int().positive(),
  status: z.enum(LEAD_STATUSES),
  notes: z.string().trim().max(1500).optional(),
});

export async function GET(req: NextRequest) {
  try {
    const session = await requireAdminUser(req);
    if (!session) {
      return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
    }

    const rows = await db.select().from(enquiries).orderBy(desc(enquiries.createdAt));

    if (req.nextUrl.searchParams.get('format') === 'csv') {
      const headers = [
        'Lead ID',
        'Student Name',
        'Mobile',
        'Email',
        'State',
        'City',
        'Qualification',
        'Interested Course',
        'Preferred College',
        'Admission Session',
        'Status',
        'Duplicate',
        'Notes',
        'Created At',
      ];
      const csvLines = [
        headers.map(sanitizeCsvCell).join(','),
        ...rows.map((r) =>
          [
            r.leadId,
            r.studentName,
            r.mobile,
            r.email,
            r.state,
            r.city,
            r.qualification,
            r.interestedCourse,
            r.preferredCollege,
            r.admissionSession,
            r.status,
            r.duplicateFlag ? 'Yes' : 'No',
            r.notes,
            r.createdAt.toISOString(),
          ]
            .map(sanitizeCsvCell)
            .join(','),
        ),
      ];
      return new NextResponse(csvLines.join('\r\n'), {
        status: 200,
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': 'attachment; filename="rudra-campus-enquiries.csv"',
        },
      });
    }

    return NextResponse.json({ enquiries: rows });
  } catch (error) {
    console.error('GET /api/admin/enquiries failed:', error);
    return NextResponse.json(
      { error: 'Unable to load enquiries.' },
      { status: 500 },
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const session = await requireAdminUser(req);
    if (!session) {
      return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
    }

    const parsed = UpdateLeadSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid lead update.' }, { status: 400 });
    }

    const updated = await db
      .update(enquiries)
      .set({
        status: parsed.data.status,
        ...(parsed.data.notes !== undefined ? { notes: parsed.data.notes } : {}),
        updatedAt: new Date(),
      })
      .where(eq(enquiries.id, parsed.data.id))
      .returning();

    if (!updated[0]) {
      return NextResponse.json({ error: 'Lead not found.' }, { status: 404 });
    }

    return NextResponse.json({ enquiry: updated[0] });
  } catch (error) {
    console.error('PATCH /api/admin/enquiries failed:', error);
    return NextResponse.json({ error: 'Unable to update lead.' }, { status: 500 });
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
      return NextResponse.json({ error: 'Invalid lead ID.' }, { status: 400 });
    }
    await db.delete(enquiries).where(eq(enquiries.id, id));
    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error('DELETE /api/admin/enquiries failed:', error);
    return NextResponse.json({ error: 'Unable to delete lead.' }, { status: 500 });
  }
}
