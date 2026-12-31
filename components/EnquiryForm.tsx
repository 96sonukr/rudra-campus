'use client';

import { useState } from 'react';
import { CheckCircle2, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import {
  ADMISSION_SESSIONS,
  BRAND,
  COURSE_STREAMS,
  INDIAN_STATES,
  QUALIFICATIONS,
} from '@/src/lib/constants';
import { auth } from '@/src/lib/firebase';

interface EnquiryFormProps {
  defaultCourse?: string;
  defaultCollege?: string;
  heading?: string;
  compact?: boolean;
}

export function EnquiryForm({
  defaultCourse = '',
  defaultCollege = '',
  heading = 'Request Free Admission Guidance',
  compact = false,
}: EnquiryFormProps) {
  const [studentName, setStudentName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [state, setState] = useState('Bihar');
  const [city, setCity] = useState('');
  const [qualification, setQualification] = useState<string>(QUALIFICATIONS[1]);
  const [interestedCourse, setInterestedCourse] = useState(
    defaultCourse || 'Engineering',
  );
  const [preferredCollege, setPreferredCollege] = useState(defaultCollege);
  const [admissionSession, setAdmissionSession] = useState<string>(
    ADMISSION_SESSIONS[0],
  );
  const [message, setMessage] = useState('');
  const [consentGiven, setConsentGiven] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{
    leadId: string;
    message: string;
    duplicateFlag: boolean;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (!consentGiven) {
      setError('Please confirm the consent checkbox to proceed.');
      return;
    }

    setSubmitting(true);
    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (auth.currentUser) {
        const token = await auth.currentUser.getIdToken();
        headers['Authorization'] = `Bearer ${token}`;
      }

      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          studentName,
          mobile,
          email,
          state,
          city,
          qualification,
          interestedCourse,
          preferredCollege,
          admissionSession,
          message,
          consentGiven,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Could not submit your enquiry.');
      } else {
        setResult({
          leadId: data.enquiry.leadId,
          message: data.message,
          duplicateFlag: Boolean(data.enquiry.duplicateFlag),
        });
      }
    } catch {
      setError(
        `Network error while submitting. Please call our helpline at ${BRAND.helpline1Display}.`,
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-[#102A56]">
              Enquiry Submitted Successfully
            </h3>
            <p className="text-sm text-slate-600">{result.message}</p>
          </div>
        </div>
        <div className="bg-[#F5F8FC] rounded-md p-4 text-sm space-y-1">
          <p className="text-slate-600">
            Tracking Lead ID:{' '}
            <span className="font-mono font-semibold text-[#102A56] tabular-nums">
              {result.leadId}
            </span>
          </p>
          <p className="text-slate-500 text-xs">
            Save this reference ID or sign in to track updates in your Student Dashboard.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={`${BRAND.whatsappHref}%20Lead%20ID:%20${encodeURIComponent(result.leadId)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[#15803D] text-white rounded-md hover:bg-[#166534] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Continue on WhatsApp</span>
          </a>
          <a
            href={BRAND.helpline1Href}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border border-[#102A56] text-[#102A56] rounded-md hover:bg-[#F5F8FC] transition-colors tabular-nums"
          >
            <Phone className="w-4 h-4" />
            <span>Call {BRAND.helpline1}</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setResult(null);
              setStudentName('');
              setMobile('');
              setEmail('');
              setMessage('');
              setConsentGiven(false);
            }}
            className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-[#102A56]"
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-5"
    >
      <div className="space-y-1">
        <h3 className="text-xl font-bold text-[#102A56]">{heading}</h3>
        <p className="text-sm text-slate-600">
          Get structured course options, eligibility checks, and official fee guidance. Or call{' '}
          <a href={BRAND.helpline1Href} className="font-semibold text-[#2563EB] hover:underline tabular-nums">
            {BRAND.helpline1}
          </a>{' '}
          /{' '}
          <a href={BRAND.helpline2Href} className="font-semibold text-[#2563EB] hover:underline tabular-nums">
            {BRAND.helpline2}
          </a>
          .
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md px-4 py-3"
        >
          {error}
        </div>
      )}

      <div className={`grid grid-cols-1 ${compact ? '' : 'sm:grid-cols-2'} gap-4`}>
        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-slate-700">Student Name *</span>
          <input
            required
            type="text"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Full name"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#2563EB] focus:outline-none"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-slate-700">Mobile Number *</span>
          <input
            required
            type="tel"
            pattern="[6-9][0-9]{9}"
            value={mobile}
            onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
            placeholder="10-digit Indian mobile"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#2563EB] focus:outline-none tabular-nums"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-slate-700">Email Address *</span>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="student@example.com"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#2563EB] focus:outline-none"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-slate-700">State *</span>
          <select
            required
            value={state}
            onChange={(e) => setState(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:border-[#2563EB] focus:outline-none"
          >
            {INDIAN_STATES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
            <option value="Other / Outside India">Other / Outside India</option>
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-slate-700">City *</span>
          <input
            required
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Patna, Delhi, Pune"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#2563EB] focus:outline-none"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-slate-700">Current Qualification *</span>
          <select
            required
            value={qualification}
            onChange={(e) => setQualification(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:border-[#2563EB] focus:outline-none"
          >
            {QUALIFICATIONS.map((q) => (
              <option key={q} value={q}>
                {q}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-slate-700">Interested Course *</span>
          <select
            required
            value={interestedCourse}
            onChange={(e) => setInterestedCourse(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:border-[#2563EB] focus:outline-none"
          >
            {COURSE_STREAMS.map((c) => (
              <option key={c.slug} value={c.name}>
                {c.name}
              </option>
            ))}
            <option value="Other / Undecided">Other / Undecided</option>
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-slate-700">Admission Session *</span>
          <select
            required
            value={admissionSession}
            onChange={(e) => setAdmissionSession(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:border-[#2563EB] focus:outline-none"
          >
            {ADMISSION_SESSIONS.map((ses) => (
              <option key={ses} value={ses}>
                {ses}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block space-y-1.5">
        <span className="text-xs font-semibold text-slate-700">
          Preferred College or Location (Optional)
        </span>
        <input
          type="text"
          value={preferredCollege}
          onChange={(e) => setPreferredCollege(e.target.value)}
          placeholder="e.g. Specific university name or preferred state"
          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#2563EB] focus:outline-none"
        />
      </label>

      <label className="block space-y-1.5">
        <span className="text-xs font-semibold text-slate-700">Message / Questions</span>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share budget preferences, entrance exam status, or scholarship questions..."
          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#2563EB] focus:outline-none resize-none"
        />
      </label>

      <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
        <input
          type="checkbox"
          checked={consentGiven}
          onChange={(e) => setConsentGiven(e.target.checked)}
          className="mt-0.5 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
        />
        <span>
          I authorise Rudra Campus counsellors to contact me via phone, email, or WhatsApp
          regarding my admission enquiry and confirm I have read the privacy notice.
        </span>
      </label>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#102A56] disabled:opacity-60 rounded-md transition-colors whitespace-nowrap"
        >
          {submitting ? 'Submitting Enquiry…' : 'Submit Admission Enquiry'}
        </button>
        <a
          href={BRAND.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#15803D] border border-[#15803D]/30 hover:bg-emerald-50 rounded-md transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp Enquiry</span>
        </a>
      </div>

      <p className="flex items-center gap-1.5 text-xs text-slate-500">
        <ShieldCheck className="w-3.5 h-3.5 text-[#102A56] shrink-0" />
        <span>
          Your details are handled confidentially. OTP verification can be enabled at launch.
        </span>
      </p>
    </form>
  );
}
