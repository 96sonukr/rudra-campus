'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Bookmark,
  Download,
  FileText,
  LogOut,
  MessageCircle,
  Phone,
  Scale,
  User,
} from 'lucide-react';
import { authFetch } from '@/src/lib/firebase';
import type { CollegeRow, EnquiryRow } from '@/src/db/schema';
import { BRAND, INDIAN_STATES, QUALIFICATIONS } from '@/src/lib/constants';
import { useApp } from '@/components/AppProviders';
import { PageHeader } from '@/components/PageHeader';

type Tab = 'overview' | 'enquiries' | 'saved' | 'profile' | 'documents';

export default function StudentDashboardPage() {
  const { firebaseUser, profile, authLoading, signIn, signOutUser, refreshProfile, compareSlugs, toggleSaveCollege } = useApp();
  const [tab, setTab] = useState<Tab>('overview');
  const [enquiries, setEnquiries] = useState<EnquiryRow[]>([]);
  const [savedColleges, setSavedColleges] = useState<CollegeRow[]>([]);
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [state, setState] = useState('');
  const [city, setCity] = useState('');
  const [qualification, setQualification] = useState('');
  const [saveMsg, setSaveMsg] = useState('');

  const loadDashboard = useCallback(async () => {
    if (!firebaseUser) return;
    setLoading(true);
    try {
      const res = await authFetch('/api/student/me');
      if (res.ok) {
        const d = await res.json();
        setEnquiries(d.enquiries ?? []);
        setSavedColleges(d.savedColleges ?? []);
        if (d.user) {
          setName(d.user.name ?? '');
          setPhone(d.user.phone ?? '');
          setState(d.user.state || 'Bihar');
          setCity(d.user.city ?? '');
          setQualification(d.user.qualification || QUALIFICATIONS[1]);
        }
      }
    } finally {
      setLoading(false);
    }
  }, [firebaseUser]);

  useEffect(() => {
    if (!firebaseUser) return;
    const id = window.setTimeout(() => {
      void loadDashboard();
    }, 0);
    return () => window.clearTimeout(id);
  }, [firebaseUser, loadDashboard]);

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    setSaveMsg('');
    const res = await authFetch('/api/student/me', {
      method: 'PUT',
      body: JSON.stringify({ name, phone, state, city, qualification }),
    });
    if (res.ok) {
      setSaveMsg('Profile updated successfully.');
      await refreshProfile();
    } else {
      setSaveMsg('Unable to update profile. Please check your details.');
    }
  }

  function downloadChecklist(title: string, lines: string[]) {
    const content = [
      `RUDRA CAMPUS — ${title}`,
      `Official Admission Helplines: ${BRAND.helpline1Display} | ${BRAND.helpline2Display}`,
      `WhatsApp: ${BRAND.helpline1}`,
      '--------------------------------------------------',
      ...lines.map((l, i) => `${i + 1}. [ ] ${l}`),
      '',
      'Always verify latest official notices on university or government portals.',
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (authLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-sm text-slate-500">
        Loading your Student Dashboard…
      </div>
    );
  }

  if (!firebaseUser) {
    return (
      <div className="bg-[#F5F8FC] min-h-[70vh] flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-lg p-8 text-center space-y-5">
          <h1 className="text-2xl font-bold text-[#102A56]">Student Dashboard</h1>
          <p className="text-sm text-slate-600">
            Sign in with Google to track enquiries, save favourite colleges, download
            admission checklists, and contact counsellors.
          </p>
          <button
            type="button"
            onClick={() => signIn()}
            className="w-full px-4 py-3 text-sm font-semibold bg-[#2563EB] hover:bg-[#102A56] text-white rounded-md"
          >
            Sign In with Google
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F5F8FC] min-h-screen pb-20">
      <PageHeader
        breadcrumb="Student Dashboard"
        title={`Welcome, ${profile?.name || firebaseUser.displayName || 'Student'}`}
        subtitle="Track your admission enquiries, shortlist favourite colleges, and keep documents ready."
        action={
          <div className="flex items-center gap-2.5">
            {profile?.role === 'admin' && (
              <Link
                href="/admin"
                className="px-4 py-2 text-xs font-semibold bg-[#D6AD60] text-[#102A56] rounded-md"
              >
                Open Admin Panel
              </Link>
            )}
            <button
              type="button"
              onClick={() => signOutUser()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-white/30 text-white hover:border-[#D6AD60] rounded-md"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-1.5 bg-white border border-slate-200 rounded-lg p-1.5">
          {(
            [
              { id: 'overview', label: 'Overview', icon: User },
              { id: 'enquiries', label: `My Enquiries (${enquiries.length})`, icon: FileText },
              { id: 'saved', label: `Saved Colleges (${savedColleges.length})`, icon: Bookmark },
              { id: 'documents', label: 'Documents & Checklists', icon: Download },
              { id: 'profile', label: 'Update Profile', icon: User },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  tab === item.id
                    ? 'bg-[#102A56] text-white'
                    : 'text-slate-600 hover:bg-[#F5F8FC]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {loading && (
          <p className="text-xs text-slate-500">Syncing records from database…</p>
        )}

        {tab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white border border-slate-200 rounded-lg p-5">
                <p className="text-xs text-slate-500">Tracked Enquiries</p>
                <p className="text-3xl font-bold text-[#102A56] mt-1 tabular-nums">
                  {enquiries.length}
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-5">
                <p className="text-xs text-slate-500">Saved Favourites</p>
                <p className="text-3xl font-bold text-[#102A56] mt-1 tabular-nums">
                  {savedColleges.length}
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-5">
                <p className="text-xs text-slate-500">Compare Shortlist</p>
                <p className="text-3xl font-bold text-[#102A56] mt-1 tabular-nums">
                  {compareSlugs.length} / 3
                </p>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="text-lg font-bold text-[#102A56]">
                  Contact Admission Counsellors
                </h2>
                <p className="text-sm text-slate-600">
                  {BRAND.counselHours} · Direct phone and WhatsApp support.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={BRAND.helpline1Href}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-[#102A56] text-white rounded-md tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D6AD60]" />
                  {BRAND.helpline1}
                </a>
                <a
                  href={BRAND.helpline2Href}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold border border-[#102A56] text-[#102A56] rounded-md tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {BRAND.helpline2}
                </a>
                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#15803D] text-white rounded-md"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
                <Link
                  href="/compare"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#F6EFE0] text-[#102A56] rounded-md"
                >
                  <Scale className="w-3.5 h-3.5" />
                  Compare
                </Link>
              </div>
            </div>
          </div>
        )}

        {tab === 'enquiries' && (
          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
            {enquiries.length === 0 ? (
              <div className="p-10 text-center space-y-3">
                <p className="text-sm font-semibold text-[#102A56]">
                  No admission enquiries submitted yet.
                </p>
                <Link
                  href="/admission-assistance"
                  className="inline-block px-4 py-2 text-xs font-semibold bg-[#2563EB] text-white rounded-md"
                >
                  Submit First Enquiry
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs min-w-[680px]">
                  <thead className="bg-[#F5F8FC] text-slate-600 border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Lead ID</th>
                      <th className="px-4 py-3 font-semibold">Course</th>
                      <th className="px-4 py-3 font-semibold">Preferred College</th>
                      <th className="px-4 py-3 font-semibold">Session</th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                      <th className="px-4 py-3 font-semibold">Counsellor Note</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {enquiries.map((e) => (
                      <tr key={e.id}>
                        <td className="px-4 py-3 font-mono font-semibold text-[#102A56] tabular-nums">
                          {e.leadId}
                        </td>
                        <td className="px-4 py-3 text-slate-800">{e.interestedCourse}</td>
                        <td className="px-4 py-3 text-slate-600">
                          {e.preferredCollege || 'Open / Guidance'}
                        </td>
                        <td className="px-4 py-3 text-slate-600">{e.admissionSession}</td>
                        <td className="px-4 py-3 font-semibold text-[#2563EB]">
                          {e.status}
                        </td>
                        <td className="px-4 py-3 text-slate-500">
                          {e.notes || 'Pending counsellor update'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {tab === 'saved' && (
          <div className="bg-white border border-slate-200 rounded-lg p-6">
            {savedColleges.length === 0 ? (
              <div className="py-10 text-center space-y-3">
                <p className="text-sm font-semibold text-[#102A56]">
                  No favourite colleges saved yet.
                </p>
                <Link
                  href="/colleges"
                  className="inline-block px-4 py-2 text-xs font-semibold bg-[#2563EB] text-white rounded-md"
                >
                  Explore Colleges
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-slate-200">
                {savedColleges.map((c) => (
                  <div
                    key={c.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <Link
                        href={`/colleges/${c.slug}`}
                        className="text-sm font-bold text-[#102A56] hover:text-[#2563EB]"
                      >
                        {c.name}
                      </Link>
                      <p className="text-xs text-slate-500">
                        {c.city}, {c.state} · {c.category} · {c.annualFeeDisplay}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Link
                        href={`/colleges/${c.slug}`}
                        className="px-3 py-1.5 text-xs font-semibold bg-[#102A56] text-white rounded-md"
                      >
                        View
                      </Link>
                      <button
                        type="button"
                        onClick={async () => {
                          await toggleSaveCollege(c.id);
                          setSavedColleges((prev) => prev.filter((item) => item.id !== c.id));
                        }}
                        className="px-3 py-1.5 text-xs font-semibold border border-slate-300 text-slate-700 hover:text-red-600 rounded-md"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'documents' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {
                title: 'India UG / PG Admission Document Checklist',
                desc: 'Standard documents required during counselling and college reporting.',
                lines: [
                  'Class 10th Marksheet & Passing Certificate',
                  'Class 12th Marksheet & Passing Certificate (plus Graduation for PG)',
                  'Entrance Exam Admit Card & Scorecard (JEE / NEET / CUET / CAT / CLAT)',
                  'Transfer / Migration / Character Certificate',
                  'Domicile & Category Certificate (if applicable)',
                  'Aadhaar Card & Passport-size Photographs',
                  'Family Income Certificate (for scholarship applications)',
                ],
              },
              {
                title: 'Study Abroad Application Checklist',
                desc: 'Key items for UK, Germany, Canada, and international university admissions.',
                lines: [
                  'Valid Passport (min. 6+ months validity)',
                  'Official Academic Transcripts & Degree Certificates',
                  'IELTS / TOEFL / PTE Scorecard',
                  'Statement of Purpose (SOP) & Academic CV',
                  '2–3 Letters of Recommendation (LOR)',
                  'APS Certificate (required for Germany Indian applicants)',
                  'NEET-UG Scorecard (mandatory for MBBS abroad)',
                ],
              },
            ].map((doc) => (
              <div
                key={doc.title}
                className="bg-white border border-slate-200 rounded-lg p-6 space-y-4"
              >
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-[#102A56]">{doc.title}</h3>
                  <p className="text-xs text-slate-600">{doc.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => downloadChecklist(doc.title, doc.lines)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#102A56] text-white hover:bg-[#2563EB] rounded-md"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Checklist</span>
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === 'profile' && (
          <form
            onSubmit={saveProfile}
            className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 max-w-2xl space-y-4"
          >
            <h2 className="text-lg font-bold text-[#102A56]">Update Student Profile</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-slate-600">Full Name</span>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-slate-600">Mobile Number</span>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md tabular-nums"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-slate-600">State</span>
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white"
                >
                  {INDIAN_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-slate-600">City</span>
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
              </label>
            </div>
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-600">Qualification</span>
              <select
                value={qualification}
                onChange={(e) => setQualification(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white"
              >
                {QUALIFICATIONS.map((q) => (
                  <option key={q} value={q}>
                    {q}
                  </option>
                ))}
              </select>
            </label>
            <div className="flex items-center gap-4 pt-2">
              <button
                type="submit"
                className="px-5 py-2.5 text-sm font-semibold bg-[#2563EB] text-white rounded-md hover:bg-[#102A56]"
              >
                Save Changes
              </button>
              {saveMsg && <p className="text-xs font-medium text-[#102A56]">{saveMsg}</p>}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
