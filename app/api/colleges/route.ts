import { and, asc, desc, eq, ilike, inArray, lte, or, type SQL } from 'drizzle-orm';
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/src/db/index.ts';
import { colleges } from '@/src/db/schema.ts';
import { ensureDatabaseSeeded } from '@/src/db/seed.ts';

export async function GET(req: NextRequest) {
  try {
    await ensureDatabaseSeeded();
    const sp = req.nextUrl.searchParams;
    const q = sp.get('q')?.trim() ?? '';
    const state = sp.get('state')?.trim() ?? '';
    const city = sp.get('city')?.trim() ?? '';
    const course = sp.get('course')?.trim() ?? '';
    const type = sp.get('type')?.trim() ?? '';
    const universityType = sp.get('universityType')?.trim() ?? '';
    const feeMaxRaw = sp.get('feeMax')?.trim() ?? '';
    const accreditation = sp.get('accreditation')?.trim() ?? '';
    const approval = sp.get('approval')?.trim() ?? '';
    const admissionStatus = sp.get('admissionStatus')?.trim() ?? '';
    const abroad = sp.get('abroad')?.trim() ?? '';
    const featured = sp.get('featured')?.trim() ?? '';
    const slugsRaw = sp.get('slugs')?.trim() ?? '';

    const conditions: SQL[] = [];

    if (q) {
      const pattern = `%${q}%`;
      const cond = or(
        ilike(colleges.name, pattern),
        ilike(colleges.city, pattern),
        ilike(colleges.state, pattern),
        ilike(colleges.coursesSummary, pattern),
        ilike(colleges.category, pattern),
        ilike(colleges.country, pattern),
      );
      if (cond) conditions.push(cond);
    }

    if (state && state !== 'All') conditions.push(ilike(colleges.state, state));
    if (city && city !== 'All') conditions.push(ilike(colleges.city, `%${city}%`));
    if (course && course !== 'All') {
      const cond = or(
        ilike(colleges.category, `%${course}%`),
        ilike(colleges.coursesSummary, `%${course}%`),
      );
      if (cond) conditions.push(cond);
    }
    if (type && type !== 'All') conditions.push(eq(colleges.type, type));
    if (universityType && universityType !== 'All') {
      conditions.push(eq(colleges.universityType, universityType));
    }
    if (feeMaxRaw) {
      const feeMax = Number.parseInt(feeMaxRaw, 10);
      if (Number.isFinite(feeMax) && feeMax > 0) {
        conditions.push(lte(colleges.annualFeeNumeric, feeMax));
      }
    }
    if (accreditation && accreditation !== 'All') {
      conditions.push(ilike(colleges.accreditation, `%${accreditation}%`));
    }
    if (approval && approval !== 'All') {
      conditions.push(ilike(colleges.approval, `%${approval}%`));
    }
    if (admissionStatus && admissionStatus !== 'All') {
      conditions.push(eq(colleges.admissionStatus, admissionStatus));
    }
    if (abroad === 'true') conditions.push(eq(colleges.isStudyAbroad, true));
    if (abroad === 'false') conditions.push(eq(colleges.isStudyAbroad, false));
    if (featured === 'true') conditions.push(eq(colleges.isFeatured, true));
    if (slugsRaw) {
      const slugList = slugsRaw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 4);
      if (slugList.length > 0) {
        conditions.push(inArray(colleges.slug, slugList));
      }
    }

    const rows =
      conditions.length > 0
        ? await db
            .select()
            .from(colleges)
            .where(and(...conditions))
            .orderBy(desc(colleges.isFeatured), asc(colleges.name))
        : await db
            .select()
            .from(colleges)
            .orderBy(desc(colleges.isFeatured), asc(colleges.name));

    return NextResponse.json({ colleges: rows });
  } catch (error) {
    console.error('GET /api/colleges failed:', error);
    return NextResponse.json(
      { error: 'Unable to load colleges right now.' },
      { status: 500 },
    );
  }
}
