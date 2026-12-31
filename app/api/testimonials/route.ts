import { and, desc, eq } from 'drizzle-orm';
import { NextResponse } from 'next/server';
import { db } from '@/src/db/index.ts';
import { testimonials } from '@/src/db/schema.ts';

export async function GET() {
  try {
    const rows = await db
      .select()
      .from(testimonials)
      .where(
        and(eq(testimonials.isPublished, true), eq(testimonials.verifiedPermission, true)),
      )
      .orderBy(desc(testimonials.id));
    return NextResponse.json({ testimonials: rows });
  } catch (error) {
    console.error('GET /api/testimonials failed:', error);
    return NextResponse.json({ testimonials: [] });
  }
}
