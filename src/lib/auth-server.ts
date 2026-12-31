import type { DecodedIdToken } from 'firebase-admin/auth';
import { eq } from 'drizzle-orm';
import { adminAuth } from './firebase-admin.ts';
import { db } from '../db/index.ts';
import { users, type UserRow } from '../db/schema.ts';

const DEFAULT_ADMIN_EMAILS = ['10sonukr1062004@gmail.com'];

export function isAdminEmail(email: string): boolean {
  const configured = (process.env.ADMIN_EMAILS ?? '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  const allowed = new Set([...DEFAULT_ADMIN_EMAILS, ...configured]);
  return allowed.has(email.trim().toLowerCase());
}

export async function verifyBearerRequest(req: Request): Promise<DecodedIdToken | null> {
  const authHeader = req.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    return null;
  }
  try {
    return await adminAuth.verifyIdToken(token);
  } catch (error) {
    console.error('Error verifying Firebase ID token:', error);
    return null;
  }
}

export async function getOrCreateAppUser(decoded: DecodedIdToken): Promise<UserRow> {
  const email = decoded.email ?? '';
  const name = decoded.name ?? email.split('@')[0] ?? 'Student';
  const adminRole = isAdminEmail(email) ? 'admin' : 'student';

  try {
    const existing = await db
      .select()
      .from(users)
      .where(eq(users.uid, decoded.uid))
      .limit(1);

    if (existing[0]) {
      const shouldPromote = adminRole === 'admin' && existing[0].role !== 'admin';
      if (shouldPromote) {
        const updated = await db
          .update(users)
          .set({ role: 'admin', email, updatedAt: new Date() })
          .where(eq(users.id, existing[0].id))
          .returning();
        return updated[0];
      }
      return existing[0];
    }

    const inserted = await db
      .insert(users)
      .values({
        uid: decoded.uid,
        email,
        name,
        role: adminRole,
      })
      .onConflictDoUpdate({
        target: users.uid,
        set: { email, updatedAt: new Date() },
      })
      .returning();

    return inserted[0];
  } catch (error) {
    console.error('Database user upsert failed:', error);
    throw new Error('Unable to sync account right now. Please try again.', { cause: error });
  }
}

export async function requireAuthenticatedUser(
  req: Request,
): Promise<{ decoded: DecodedIdToken; user: UserRow } | null> {
  const decoded = await verifyBearerRequest(req);
  if (!decoded) return null;
  const user = await getOrCreateAppUser(decoded);
  return { decoded, user };
}

export async function requireAdminUser(
  req: Request,
): Promise<{ decoded: DecodedIdToken; user: UserRow } | null> {
  const session = await requireAuthenticatedUser(req);
  if (!session || session.user.role !== 'admin') return null;
  return session;
}

export function sanitizeCsvCell(value: unknown): string {
  const raw = String(value ?? '');
  const trimmed = raw.replace(/\r?\n/g, ' ');
  const neutralized = /^[=+\-@\t\r]/.test(trimmed) ? `'${trimmed}` : trimmed;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

export function safeUrl(url: string): string {
  const trimmed = (url ?? '').trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}
