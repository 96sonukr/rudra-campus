import { asc, desc, sql } from 'drizzle-orm';
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/src/db/index.ts';
import {
  articles,
  colleges,
  courses,
  enquiries,
  scholarships,
  seoPages,
  testimonials,
  users,
} from '@/src/db/schema.ts';
import { ensureDatabaseSeeded } from '@/src/db/seed.ts';
import { requireAdminUser } from '@/src/lib/auth-server.ts';

export async function GET(req: NextRequest) {
  try {
    const session = await requireAdminUser(req);
    if (!session) {
      return NextResponse.json(
        { error: 'Admin access required.' },
        { status: 403 },
      );
    }

    await ensureDatabaseSeeded();

    const [
      collegeRows,
      courseRows,
      enquiryRows,
      scholarshipRows,
      articleRows,
      testimonialRows,
      seoRows,
      userCountRow,
      studentRows,
    ] = await Promise.all([
      db.select().from(colleges).orderBy(asc(colleges.name)),
      db.select().from(courses).orderBy(asc(courses.stream), asc(courses.title)),
      db.select().from(enquiries).orderBy(desc(enquiries.createdAt)),
      db.select().from(scholarships).orderBy(asc(scholarships.id)),
      db.select().from(articles).orderBy(desc(articles.id)),
      db.select().from(testimonials).orderBy(desc(testimonials.id)),
      db.select().from(seoPages).orderBy(asc(seoPages.pagePath)),
      db.select({ count: sql<number>`count(*)::int` }).from(users),
      db
        .select({
          id: users.id,
          name: users.name,
          email: users.email,
          phone: users.phone,
          state: users.state,
          city: users.city,
          qualification: users.qualification,
          role: users.role,
          createdAt: users.createdAt,
        })
        .from(users)
        .orderBy(desc(users.createdAt)),
    ]);

    const statusCounts: Record<string, number> = {};
    for (const lead of enquiryRows) {
      statusCounts[lead.status] = (statusCounts[lead.status] ?? 0) + 1;
    }

    return NextResponse.json({
      stats: {
        colleges: collegeRows.length,
        courses: courseRows.length,
        enquiries: enquiryRows.length,
        newEnquiries: statusCounts['New'] ?? 0,
        convertedEnquiries: statusCounts['Converted'] ?? 0,
        students: userCountRow[0]?.count ?? 0,
        scholarships: scholarshipRows.length,
        articles: articleRows.length,
        statusCounts,
      },
      colleges: collegeRows,
      courses: courseRows,
      enquiries: enquiryRows,
      scholarships: scholarshipRows,
      articles: articleRows,
      testimonials: testimonialRows,
      seoPages: seoRows,
      students: studentRows,
    });
  } catch (error) {
    console.error('GET /api/admin/overview failed:', error);
    return NextResponse.json(
      { error: 'Unable to load admin overview.' },
      { status: 500 },
    );
  }
}
