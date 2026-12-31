import { sql } from 'drizzle-orm';
import { db } from './index.ts';
import {
  articles,
  colleges,
  courses,
  scholarships,
  seoPages,
} from './schema.ts';
import {
  SEED_ARTICLES,
  SEED_COLLEGES,
  SEED_COURSES,
  SEED_SCHOLARSHIPS,
  SEED_SEO_PAGES,
} from './seed-data.ts';
import { UNIVERSITIES_50 } from './universities-50.ts';

let seedPromise: Promise<void> | null = null;

export async function ensureDatabaseSeeded(): Promise<void> {
  if (seedPromise) return seedPromise;

  seedPromise = (async () => {
    try {
      const [{ count }] = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(colleges);

      if (count === 0) {
        for (const row of SEED_COLLEGES) {
          await db.insert(colleges).values(row).onConflictDoNothing({ target: colleges.slug });
        }
        for (const row of SEED_COURSES) {
          await db.insert(courses).values(row).onConflictDoNothing({ target: courses.slug });
        }
        for (const row of SEED_SCHOLARSHIPS) {
          await db
            .insert(scholarships)
            .values(row)
            .onConflictDoNothing({ target: scholarships.slug });
        }
        for (const row of SEED_ARTICLES) {
          await db.insert(articles).values(row).onConflictDoNothing({ target: articles.slug });
        }
        for (const row of SEED_SEO_PAGES) {
          await db
            .insert(seoPages)
            .values(row)
            .onConflictDoNothing({ target: seoPages.pagePath });
        }
      }

      for (const uni of UNIVERSITIES_50) {
        await db.insert(colleges).values(uni).onConflictDoNothing({ target: colleges.slug });
      }
    } catch (error) {
      seedPromise = null;
      console.error('Database seed failed:', error);
      throw error;
    }
  })();

  return seedPromise;
}
