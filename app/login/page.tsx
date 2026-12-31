'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { GraduationCap, ShieldCheck } from 'lucide-react';
import { useApp } from '@/components/AppProviders';
import { BRAND } from '@/src/lib/constants';

export default function LoginPage() {
  const router = useRouter();
  const { firebaseUser, profile, authLoading, signIn } = useApp();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!authLoading && firebaseUser && profile) {
      router.replace(profile.role === 'admin' ? '/admin' : '/dashboard');
    }
  }, [authLoading, firebaseUser, profile, router]);

  async function handleGoogleLogin() {
    setError('');
    setBusy(true);
    try {
      await signIn();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Sign-in was cancelled or blocked. Please try again.',
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="bg-[#F5F8FC] min-h-[75vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-lg p-8 space-y-6">
        <div className="space-y-2 text-center">
          <div className="w-12 h-12 rounded-lg bg-[#102A56] text-[#D6AD60] flex items-center justify-center mx-auto">
            <GraduationCap className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-[#102A56]">Student & Portal Login</h1>
          <p className="text-sm text-slate-600">
            Sign in securely with Google to save favourite colleges, track admission
            enquiries, or access the Rudra Campus dashboard.
          </p>
        </div>

        {error && (
          <div className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-md px-3.5 py-2.5">
            {error}
          </div>
        )}

        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={busy || authLoading}
          className="w-full px-4 py-3 text-sm font-semibold bg-[#102A56] hover:bg-[#2563EB] disabled:opacity-60 text-white rounded-md transition-colors"
        >
          {busy ? 'Signing in…' : 'Continue with Google'}
        </button>

        <div className="pt-4 border-t border-slate-100 space-y-3 text-xs text-slate-600 text-center">
          <p className="flex items-center justify-center gap-1.5 text-slate-500">
            <ShieldCheck className="w-4 h-4 text-[#2563EB]" />
            <span>Verified token authentication · Zero password exposure</span>
          </p>
          <p>
            New to Rudra Campus?{' '}
            <Link href="/register" className="font-semibold text-[#2563EB] hover:underline">
              Create student account
            </Link>
          </p>
          <p>
            Need immediate help? Call{' '}
            <a href={BRAND.helpline1Href} className="font-semibold text-[#102A56] tabular-nums">
              {BRAND.helpline1}
            </a>{' '}
            /{' '}
            <a href={BRAND.helpline2Href} className="font-semibold text-[#102A56] tabular-nums">
              {BRAND.helpline2}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
