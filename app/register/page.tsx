'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CheckCircle2, GraduationCap } from 'lucide-react';
import { useApp } from '@/components/AppProviders';

export default function RegisterPage() {
  const router = useRouter();
  const { firebaseUser, profile, authLoading, signIn } = useApp();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!authLoading && firebaseUser && profile) {
      router.replace('/dashboard');
    }
  }, [authLoading, firebaseUser, profile, router]);

  async function handleRegister() {
    setError('');
    setBusy(true);
    try {
      await signIn();
      router.push('/dashboard');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Registration was cancelled. Please try again.',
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
          <h1 className="text-2xl font-bold text-[#102A56]">
            Create Your Student Account
          </h1>
          <p className="text-sm text-slate-600">
            Unlock personalised shortlists, tracked enquiries, and downloadable admission
            checklists.
          </p>
        </div>

        <ul className="space-y-2 text-xs text-slate-700 bg-[#F5F8FC] rounded-md p-4">
          {[
            'Save and compare shortlisted colleges',
            'Track admission enquiries and counsellor notes',
            'Download Class 10th / 12th / Study Abroad checklists',
            'Keep academic profile ready for quick enquiries',
          ].map((b) => (
            <li key={b} className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        {error && (
          <div className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-md px-3.5 py-2.5">
            {error}
          </div>
        )}

        <button
          type="button"
          onClick={handleRegister}
          disabled={busy || authLoading}
          className="w-full px-4 py-3 text-sm font-semibold bg-[#2563EB] hover:bg-[#102A56] disabled:opacity-60 text-white rounded-md transition-colors"
        >
          {busy ? 'Creating Account…' : 'Register with Google'}
        </button>

        <p className="text-xs text-center text-slate-600">
          Already registered?{' '}
          <Link href="/login" className="font-semibold text-[#2563EB] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
