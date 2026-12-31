'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Download,
  LogOut,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import { authFetch } from '@/src/lib/firebase';
import type {
  ArticleRow,
  CollegeRow,
  CourseRow,
  EnquiryRow,
  ScholarshipRow,
  SeoPageRow,
  TestimonialRow,
} from '@/src/db/schema';
import { COURSE_STREAMS, LEAD_STATUSES } from '@/src/lib/constants';
import { useApp } from '@/components/AppProviders';
import { PageHeader } from '@/components/PageHeader';

type AdminTab =
  | 'overview'
  | 'enquiries'
  | 'colleges'
  | 'courses'
  | 'scholarships'
  | 'articles'
  | 'testimonials'
  | 'students'
  | 'seo';

interface StudentSummary {
  id: number;
  name: string;
  email: string;
  phone: string;
  state: string;
  city: string;
  qualification: string;
  role: string;
  createdAt: string;
}

interface AdminData {
  stats: {
    colleges: number;
    courses: number;
    enquiries: number;
    newEnquiries: number;
    convertedEnquiries: number;
    students: number;
    scholarships: number;
    articles: number;
    statusCounts: Record<string, number>;
  };
  colleges: CollegeRow[];
  courses: CourseRow[];
  enquiries: EnquiryRow[];
  scholarships: ScholarshipRow[];
  articles: ArticleRow[];
  testimonials: TestimonialRow[];
  seoPages: SeoPageRow[];
  students: StudentSummary[];
}

export default function AdminDashboardPage() {
  const { firebaseUser, profile, authLoading, signIn, signOutUser } = useApp();
  const [tab, setTab] = useState<AdminTab>('overview');
  const [data, setData] = useState<AdminData | null>(null);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [loading, setLoading] = useState(false);

  // Lead filters
  const [leadSearch, setLeadSearch] = useState('');
  const [leadStatusFilter, setLeadStatusFilter] = useState('All');
  const [leadPage, setLeadPage] = useState(1);
  const pageSize = 10;

  // Inline photo URL editing state
  const [editingCollegeId, setEditingCollegeId] = useState<number | null>(null);
  const [editingPhotoUrl, setEditingPhotoUrl] = useState('');

  // Forms state
  const [newCollege, setNewCollege] = useState({
    name: '',
    slug: '',
    shortCode: 'RC',
    type: 'Private' as 'Government' | 'Private' | 'Deemed',
    universityType: 'Private University',
    state: 'Bihar',
    city: '',
    category: 'Engineering',
    coursesSummary: '',
    annualFeeDisplay: '',
    annualFeeNumeric: 100000,
    accreditation: 'Awaiting Official Verification',
    approval: 'Awaiting Official Verification',
    admissionStatus: 'Enquiry Open',
    about: '',
    imageUrl: '',
  });

  const [newCourse, setNewCourse] = useState({
    slug: '',
    stream: 'Engineering',
    title: '',
    shortName: '',
    level: 'UG',
    duration: '4 Years',
    overview: '',
    eligibility: '',
    admissionProcess: '',
    entranceExams: '',
    careerOpportunities: '',
  });

  const [newTestimonial, setNewTestimonial] = useState({
    studentName: '',
    program: '',
    institution: '',
    quote: '',
    verifiedPermission: false,
    isPublished: false,
  });

  const [newSeo, setNewSeo] = useState({
    pagePath: '/',
    title: '',
    metaDescription: '',
  });

  const loadData = useCallback(async () => {
    if (!firebaseUser) return;
    setLoading(true);
    setError('');
    try {
      const res = await authFetch('/api/admin/overview');
      if (res.status === 403) {
        setError('This account does not have administrator permissions.');
        setData(null);
      } else if (!res.ok) {
        setError('Unable to load admin console data.');
      } else {
        setData(await res.json());
      }
    } catch {
      setError('Connection error loading admin console.');
    } finally {
      setLoading(false);
    }
  }, [firebaseUser]);

  useEffect(() => {
    if (!firebaseUser) return;
    const id = window.setTimeout(() => {
      void loadData();
    }, 0);
    return () => window.clearTimeout(id);
  }, [firebaseUser, loadData]);

  const filteredLeads = useMemo(() => {
    if (!data) return [];
    return data.enquiries.filter((e) => {
      const matchStatus = leadStatusFilter === 'All' || e.status === leadStatusFilter;
      const q = leadSearch.trim().toLowerCase();
      const matchQ =
        !q ||
        e.studentName.toLowerCase().includes(q) ||
        e.leadId.toLowerCase().includes(q) ||
        e.mobile.includes(q) ||
        e.interestedCourse.toLowerCase().includes(q) ||
        e.city.toLowerCase().includes(q);
      return matchStatus && matchQ;
    });
  }, [data, leadSearch, leadStatusFilter]);

  const paginatedLeads = useMemo(() => {
    const start = (leadPage - 1) * pageSize;
    return filteredLeads.slice(start, start + pageSize);
  }, [filteredLeads, leadPage]);

  async function updateLeadStatus(id: number, status: string) {
    setFeedback('');
    const res = await authFetch('/api/admin/enquiries', {
      method: 'PATCH',
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setFeedback(`Lead status updated to ${status}.`);
      await loadData();
    }
  }

  async function exportCsv() {
    const res = await authFetch('/api/admin/enquiries?format=csv');
    if (!res.ok) return;
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rudra-campus-enquiries.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleAddCollege(e: React.FormEvent) {
    e.preventDefault();
    setFeedback('');
    const res = await authFetch('/api/admin/colleges', {
      method: 'POST',
      body: JSON.stringify(newCollege),
    });
    const d = await res.json();
    if (res.ok) {
      setFeedback('College added to directory.');
      setNewCollege({ ...newCollege, name: '', slug: '', city: '', coursesSummary: '', annualFeeDisplay: '', about: '' });
      await loadData();
    } else {
      setFeedback(d.error ?? 'Failed to add college.');
    }
  }

  async function handleAddCourse(e: React.FormEvent) {
    e.preventDefault();
    setFeedback('');
    const res = await authFetch('/api/admin/courses', {
      method: 'POST',
      body: JSON.stringify(newCourse),
    });
    const d = await res.json();
    if (res.ok) {
      setFeedback('Course added.');
      setNewCourse({ ...newCourse, slug: '', title: '', shortName: '', overview: '', eligibility: '', admissionProcess: '' });
      await loadData();
    } else {
      setFeedback(d.error ?? 'Failed to add course.');
    }
  }

  async function handleAddTestimonial(e: React.FormEvent) {
    e.preventDefault();
    setFeedback('');
    const res = await authFetch('/api/admin/content', {
      method: 'POST',
      body: JSON.stringify({ kind: 'testimonial', ...newTestimonial }),
    });
    if (res.ok) {
      setFeedback('Testimonial saved.');
      setNewTestimonial({
        studentName: '',
        program: '',
        institution: '',
        quote: '',
        verifiedPermission: false,
        isPublished: false,
      });
      await loadData();
    }
  }

  async function handleSaveSeo(e: React.FormEvent) {
    e.preventDefault();
    setFeedback('');
    const res = await authFetch('/api/admin/content', {
      method: 'POST',
      body: JSON.stringify({ kind: 'seo', ...newSeo }),
    });
    if (res.ok) {
      setFeedback('SEO metadata updated.');
      setNewSeo({ pagePath: '/', title: '', metaDescription: '' });
      await loadData();
    }
  }

  if (authLoading) {
    return <div className="p-16 text-center text-sm text-slate-500">Checking access…</div>;
  }

  if (!firebaseUser) {
    return (
      <div className="bg-[#F5F8FC] min-h-[70vh] flex items-center justify-center px-4">
        <div className="bg-white border border-slate-200 rounded-lg p-8 max-w-md w-full text-center space-y-5">
          <h1 className="text-2xl font-bold text-[#102A56]">Admin Dashboard</h1>
          <p className="text-sm text-slate-600">
            Sign in with your authorised administrator Google account to manage Rudra
            Campus colleges, courses, enquiries, and content.
          </p>
          <button
            type="button"
            onClick={() => signIn()}
            className="w-full py-3 text-sm font-semibold bg-[#102A56] text-white rounded-md hover:bg-[#2563EB]"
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
        breadcrumb="Admin Panel"
        title="Rudra Campus Admin Console"
        subtitle={`Signed in as ${profile?.email ?? firebaseUser.email}`}
        action={
          <button
            type="button"
            onClick={() => signOutUser()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-white/30 text-white rounded-md"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-md px-4 py-3 text-sm">
            {error}
          </div>
        )}

        {feedback && (
          <div className="bg-blue-50 border border-blue-200 text-[#102A56] rounded-md px-4 py-3 text-sm font-medium">
            {feedback}
          </div>
        )}

        {data && (
          <>
            {/* Tabs */}
            <div className="flex flex-wrap gap-1.5 bg-white border border-slate-200 rounded-lg p-1.5">
              {(
                [
                  ['overview', 'Overview'],
                  ['enquiries', `Enquiries (${data.stats.enquiries})`],
                  ['colleges', `Colleges (${data.stats.colleges})`],
                  ['courses', `Courses (${data.stats.courses})`],
                  ['scholarships', `Scholarships (${data.stats.scholarships})`],
                  ['articles', `Articles (${data.stats.articles})`],
                  ['testimonials', 'Testimonials'],
                  ['students', `Students (${data.stats.students})`],
                  ['seo', 'SEO Metadata'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    tab === id
                      ? 'bg-[#102A56] text-white'
                      : 'text-slate-600 hover:bg-[#F5F8FC]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {loading && <p className="text-xs text-slate-500">Refreshing…</p>}

            {/* Overview */}
            {tab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'Total Enquiries', val: data.stats.enquiries },
                    { label: 'New Leads', val: data.stats.newEnquiries },
                    { label: 'Converted Leads', val: data.stats.convertedEnquiries },
                    { label: 'Colleges Listed', val: data.stats.colleges },
                    { label: 'Course Guides', val: data.stats.courses },
                    { label: 'Registered Users', val: data.stats.students },
                    { label: 'Scholarships', val: data.stats.scholarships },
                    { label: 'Articles', val: data.stats.articles },
                  ].map((kpi) => (
                    <div
                      key={kpi.label}
                      className="bg-white border border-slate-200 rounded-lg p-5"
                    >
                      <p className="text-xs text-slate-500">{kpi.label}</p>
                      <p className="text-3xl font-bold text-[#102A56] mt-1 tabular-nums">
                        {kpi.val}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
                  <h2 className="text-base font-bold text-[#102A56]">
                    Lead Pipeline Breakdown
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                    {LEAD_STATUSES.map((st) => (
                      <div key={st} className="bg-[#F5F8FC] rounded-md p-3">
                        <p className="text-[11px] text-slate-500 truncate">{st}</p>
                        <p className="text-xl font-bold text-[#102A56] tabular-nums mt-0.5">
                          {data.stats.statusCounts[st] ?? 0}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Enquiries / Lead Management */}
            {tab === 'enquiries' && (
              <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        value={leadSearch}
                        onChange={(e) => {
                          setLeadSearch(e.target.value);
                          setLeadPage(1);
                        }}
                        placeholder="Search Lead ID, name, mobile…"
                        className="pl-8 pr-3 py-2 text-xs border border-slate-300 rounded-md"
                      />
                    </div>
                    <select
                      value={leadStatusFilter}
                      onChange={(e) => {
                        setLeadStatusFilter(e.target.value);
                        setLeadPage(1);
                      }}
                      className="px-3 py-2 text-xs border border-slate-300 rounded-md bg-white"
                    >
                      <option value="All">All Statuses</option>
                      {LEAD_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    type="button"
                    onClick={exportCsv}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#102A56] text-white rounded-md hover:bg-[#2563EB] whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export CSV</span>
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs min-w-[900px]">
                    <thead className="bg-[#F5F8FC] border-b border-slate-200 text-slate-600">
                      <tr>
                        <th className="p-3">Lead ID</th>
                        <th className="p-3">Student</th>
                        <th className="p-3">Contact</th>
                        <th className="p-3">Location</th>
                        <th className="p-3">Course</th>
                        <th className="p-3">Status</th>
                        <th className="p-3">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {paginatedLeads.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="p-8 text-center text-slate-500">
                            No matching admission enquiries.
                          </td>
                        </tr>
                      ) : (
                        paginatedLeads.map((lead) => (
                          <tr key={lead.id}>
                            <td className="p-3 font-mono font-semibold text-[#102A56] tabular-nums">
                              {lead.leadId}
                              {lead.duplicateFlag && (
                                <span className="block text-[10px] text-amber-700 font-sans">
                                  Duplicate flag
                                </span>
                              )}
                            </td>
                            <td className="p-3">
                              <p className="font-semibold text-slate-800">
                                {lead.studentName}
                              </p>
                              <p className="text-slate-500">{lead.qualification}</p>
                            </td>
                            <td className="p-3 tabular-nums">
                              <p>{lead.mobile}</p>
                              <p className="text-slate-500">{lead.email}</p>
                            </td>
                            <td className="p-3 text-slate-600">
                              {lead.city}, {lead.state}
                            </td>
                            <td className="p-3">
                              <p className="text-slate-800">{lead.interestedCourse}</p>
                              <p className="text-slate-500 truncate max-w-[160px]">
                                {lead.preferredCollege || 'Any college'}
                              </p>
                            </td>
                            <td className="p-3">
                              <select
                                value={lead.status}
                                onChange={(e) => updateLeadStatus(lead.id, e.target.value)}
                                className="px-2 py-1 text-xs border border-slate-300 rounded bg-white"
                              >
                                {LEAD_STATUSES.map((s) => (
                                  <option key={s} value={s}>
                                    {s}
                                  </option>
                                ))}
                              </select>
                            </td>
                            <td className="p-3">
                              <button
                                type="button"
                                aria-label="Delete enquiry"
                                onClick={async () => {
                                  await authFetch(`/api/admin/enquiries?id=${lead.id}`, {
                                    method: 'DELETE',
                                  });
                                  await loadData();
                                }}
                                className="p-1.5 text-slate-400 hover:text-red-600"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                {filteredLeads.length > pageSize && (
                  <div className="flex items-center justify-between pt-2 text-xs text-slate-600">
                    <span>
                      Page {leadPage} of {Math.ceil(filteredLeads.length / pageSize)}
                    </span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        disabled={leadPage <= 1}
                        onClick={() => setLeadPage((p) => p - 1)}
                        className="px-3 py-1 border border-slate-300 rounded disabled:opacity-40"
                      >
                        Previous
                      </button>
                      <button
                        type="button"
                        disabled={leadPage * pageSize >= filteredLeads.length}
                        onClick={() => setLeadPage((p) => p + 1)}
                        className="px-3 py-1 border border-slate-300 rounded disabled:opacity-40"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Colleges CRUD */}
            {tab === 'colleges' && (
              <div className="space-y-6">
                <form
                  onSubmit={handleAddCollege}
                  className="bg-white border border-slate-200 rounded-lg p-6 space-y-4"
                >
                  <h2 className="text-base font-bold text-[#102A56] inline-flex items-center gap-1.5">
                    <Plus className="w-4 h-4" /> Add College Listing
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <input required placeholder="College Name" value={newCollege.name} onChange={(e) => setNewCollege({ ...newCollege, name: e.target.value })} className="px-3 py-2 border border-slate-300 rounded" />
                    <input required placeholder="url-slug-lowercase" value={newCollege.slug} onChange={(e) => setNewCollege({ ...newCollege, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })} className="px-3 py-2 border border-slate-300 rounded" />
                    <select value={newCollege.category} onChange={(e) => setNewCollege({ ...newCollege, category: e.target.value })} className="px-3 py-2 border border-slate-300 rounded bg-white">
                      {COURSE_STREAMS.map((c) => <option key={c.slug} value={c.name}>{c.name}</option>)}
                    </select>
                    <select value={newCollege.type} onChange={(e) => setNewCollege({ ...newCollege, type: e.target.value as 'Government' | 'Private' | 'Deemed' })} className="px-3 py-2 border border-slate-300 rounded bg-white">
                      <option value="Government">Government</option>
                      <option value="Private">Private</option>
                      <option value="Deemed">Deemed</option>
                    </select>
                    <input required placeholder="State" value={newCollege.state} onChange={(e) => setNewCollege({ ...newCollege, state: e.target.value })} className="px-3 py-2 border border-slate-300 rounded" />
                    <input required placeholder="City" value={newCollege.city} onChange={(e) => setNewCollege({ ...newCollege, city: e.target.value })} className="px-3 py-2 border border-slate-300 rounded" />
                    <input required placeholder="Courses summary" value={newCollege.coursesSummary} onChange={(e) => setNewCollege({ ...newCollege, coursesSummary: e.target.value })} className="px-3 py-2 border border-slate-300 rounded" />
                    <input required placeholder="Annual Fee Display" value={newCollege.annualFeeDisplay} onChange={(e) => setNewCollege({ ...newCollege, annualFeeDisplay: e.target.value })} className="px-3 py-2 border border-slate-300 rounded" />
                    <input placeholder="Image URL (optional)" value={newCollege.imageUrl} onChange={(e) => setNewCollege({ ...newCollege, imageUrl: e.target.value })} className="px-3 py-2 border border-slate-300 rounded" />
                  </div>
                  <textarea required rows={2} placeholder="About the college (clearly note if demo / awaiting verification)" value={newCollege.about} onChange={(e) => setNewCollege({ ...newCollege, about: e.target.value })} className="w-full px-3 py-2 text-xs border border-slate-300 rounded" />
                  <button type="submit" className="px-4 py-2 text-xs font-semibold bg-[#2563EB] text-white rounded">
                    Save College
                  </button>
                </form>

                <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-100">
                  {data.colleges.map((c) => (
                    <div key={c.id} className="p-4 space-y-2.5 text-xs">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="font-bold text-[#102A56]">{c.name}</p>
                          <p className="text-slate-500">
                            {c.city}, {c.state} · {c.type} · {c.category}
                          </p>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              if (editingCollegeId === c.id) {
                                setEditingCollegeId(null);
                                setEditingPhotoUrl('');
                              } else {
                                setEditingCollegeId(c.id);
                                setEditingPhotoUrl(c.imageUrl);
                              }
                            }}
                            className="text-[#2563EB] hover:underline font-medium"
                          >
                            {editingCollegeId === c.id ? 'Cancel' : 'Update Photo'}
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              await authFetch(`/api/admin/colleges?id=${c.id}`, { method: 'DELETE' });
                              await loadData();
                            }}
                            className="text-red-600 hover:underline"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                      {editingCollegeId === c.id && (
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-1">
                          <input
                            type="url"
                            placeholder="https://... or /images/..."
                            value={editingPhotoUrl}
                            onChange={(e) => setEditingPhotoUrl(e.target.value)}
                            className="flex-1 px-3 py-1.5 text-xs border border-slate-300 rounded"
                          />
                          <button
                            type="button"
                            onClick={async () => {
                              const trimmed = editingPhotoUrl.trim();
                              if (!trimmed) return;
                              const res = await authFetch('/api/admin/colleges', {
                                method: 'PUT',
                                body: JSON.stringify({
                                  id: c.id,
                                  slug: c.slug,
                                  name: c.name,
                                  shortCode: c.shortCode,
                                  type: c.type,
                                  universityType: c.universityType,
                                  state: c.state,
                                  city: c.city,
                                  country: c.country,
                                  isStudyAbroad: c.isStudyAbroad,
                                  address: c.address,
                                  category: c.category,
                                  coursesSummary: c.coursesSummary,
                                  annualFeeDisplay: c.annualFeeDisplay,
                                  annualFeeNumeric: c.annualFeeNumeric,
                                  accreditation: c.accreditation,
                                  approval: c.approval,
                                  admissionStatus: c.admissionStatus,
                                  verificationStatus: c.verificationStatus,
                                  imageUrl: trimmed,
                                  about: c.about,
                                  eligibility: c.eligibility,
                                  admissionProcess: c.admissionProcess,
                                  infrastructure: c.infrastructure,
                                  facilities: c.facilities,
                                  hostelInfo: c.hostelInfo,
                                  officialWebsite: c.officialWebsite,
                                  contactEmail: c.contactEmail,
                                  contactPhone: c.contactPhone,
                                  isFeatured: c.isFeatured,
                                }),
                              });
                              if (res.ok) {
                                setFeedback(`Updated photo URL for ${c.name}.`);
                                setEditingCollegeId(null);
                                setEditingPhotoUrl('');
                                await loadData();
                              } else {
                                setFeedback('Unable to update photo URL.');
                              }
                            }}
                            className="px-3.5 py-1.5 text-xs font-semibold bg-[#102A56] text-white rounded hover:bg-[#2563EB] whitespace-nowrap"
                          >
                            Save Photo URL
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Courses CRUD */}
            {tab === 'courses' && (
              <div className="space-y-6">
                <form
                  onSubmit={handleAddCourse}
                  className="bg-white border border-slate-200 rounded-lg p-6 space-y-3 text-xs"
                >
                  <h2 className="text-base font-bold text-[#102A56]">Add Course Guide</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input required placeholder="Course Title" value={newCourse.title} onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })} className="px-3 py-2 border border-slate-300 rounded" />
                    <input required placeholder="short-slug" value={newCourse.slug} onChange={(e) => setNewCourse({ ...newCourse, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })} className="px-3 py-2 border border-slate-300 rounded" />
                    <input required placeholder="Short Name (e.g. BBA)" value={newCourse.shortName} onChange={(e) => setNewCourse({ ...newCourse, shortName: e.target.value })} className="px-3 py-2 border border-slate-300 rounded" />
                    <input required placeholder="Stream" value={newCourse.stream} onChange={(e) => setNewCourse({ ...newCourse, stream: e.target.value })} className="px-3 py-2 border border-slate-300 rounded" />
                    <input required placeholder="Level (UG / PG / Diploma)" value={newCourse.level} onChange={(e) => setNewCourse({ ...newCourse, level: e.target.value })} className="px-3 py-2 border border-slate-300 rounded" />
                    <input required placeholder="Duration" value={newCourse.duration} onChange={(e) => setNewCourse({ ...newCourse, duration: e.target.value })} className="px-3 py-2 border border-slate-300 rounded" />
                  </div>
                  <textarea required rows={2} placeholder="Course Overview" value={newCourse.overview} onChange={(e) => setNewCourse({ ...newCourse, overview: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded" />
                  <input required placeholder="Eligibility" value={newCourse.eligibility} onChange={(e) => setNewCourse({ ...newCourse, eligibility: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded" />
                  <input required placeholder="Admission Process" value={newCourse.admissionProcess} onChange={(e) => setNewCourse({ ...newCourse, admissionProcess: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded" />
                  <button type="submit" className="px-4 py-2 font-semibold bg-[#2563EB] text-white rounded">
                    Save Course
                  </button>
                </form>

                <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-100">
                  {data.courses.map((c) => (
                    <div key={c.id} className="p-4 flex items-center justify-between gap-4 text-xs">
                      <div>
                        <p className="font-bold text-[#102A56]">{c.title}</p>
                        <p className="text-slate-500">
                          {c.stream} · {c.level} · {c.duration}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          await authFetch(`/api/admin/courses?id=${c.id}`, { method: 'DELETE' });
                          await loadData();
                        }}
                        className="text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Scholarships */}
            {tab === 'scholarships' && (
              <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-100">
                {data.scholarships.map((s) => (
                  <div key={s.id} className="p-4 flex items-center justify-between gap-4 text-xs">
                    <div>
                      <p className="font-bold text-[#102A56]">{s.title}</p>
                      <p className="text-slate-500">{s.provider} · {s.category}</p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await authFetch(`/api/admin/content?kind=scholarship&id=${s.id}`, { method: 'DELETE' });
                        await loadData();
                      }}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Articles */}
            {tab === 'articles' && (
              <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-100">
                {data.articles.map((a) => (
                  <div key={a.id} className="p-4 flex items-center justify-between gap-4 text-xs">
                    <div>
                      <p className="font-bold text-[#102A56]">{a.title}</p>
                      <p className="text-slate-500">{a.category} · {a.publishedDate}</p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await authFetch(`/api/admin/content?kind=article&id=${a.id}`, { method: 'DELETE' });
                        await loadData();
                      }}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Verified Testimonials */}
            {tab === 'testimonials' && (
              <div className="space-y-6">
                <form
                  onSubmit={handleAddTestimonial}
                  className="bg-white border border-slate-200 rounded-lg p-6 space-y-3 text-xs"
                >
                  <h2 className="text-base font-bold text-[#102A56]">
                    Publish Verified Student Testimonial
                  </h2>
                  <p className="text-slate-500">
                    Only testimonials marked with written student permission appear publicly.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input required placeholder="Student Full Name" value={newTestimonial.studentName} onChange={(e) => setNewTestimonial({ ...newTestimonial, studentName: e.target.value })} className="px-3 py-2 border border-slate-300 rounded" />
                    <input required placeholder="Program (e.g. B.Tech)" value={newTestimonial.program} onChange={(e) => setNewTestimonial({ ...newTestimonial, program: e.target.value })} className="px-3 py-2 border border-slate-300 rounded" />
                    <input required placeholder="Institution" value={newTestimonial.institution} onChange={(e) => setNewTestimonial({ ...newTestimonial, institution: e.target.value })} className="px-3 py-2 border border-slate-300 rounded" />
                  </div>
                  <textarea required rows={3} placeholder="Verified student quote" value={newTestimonial.quote} onChange={(e) => setNewTestimonial({ ...newTestimonial, quote: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded" />
                  <div className="flex flex-wrap gap-5">
                    <label className="inline-flex items-center gap-2">
                      <input type="checkbox" checked={newTestimonial.verifiedPermission} onChange={(e) => setNewTestimonial({ ...newTestimonial, verifiedPermission: e.target.checked })} />
                      <span>Written permission obtained</span>
                    </label>
                    <label className="inline-flex items-center gap-2">
                      <input type="checkbox" checked={newTestimonial.isPublished} onChange={(e) => setNewTestimonial({ ...newTestimonial, isPublished: e.target.checked })} />
                      <span>Publish on Homepage</span>
                    </label>
                  </div>
                  <button type="submit" className="px-4 py-2 font-semibold bg-[#2563EB] text-white rounded">
                    Save Testimonial
                  </button>
                </form>

                <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-100">
                  {data.testimonials.length === 0 ? (
                    <p className="p-6 text-xs text-slate-500">No verified testimonials added yet.</p>
                  ) : (
                    data.testimonials.map((t) => (
                      <div key={t.id} className="p-4 flex items-center justify-between gap-4 text-xs">
                        <div>
                          <p className="font-bold text-[#102A56]">
                            {t.studentName} · {t.program}
                          </p>
                          <p className="text-slate-600">{t.quote}</p>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            await authFetch(`/api/admin/content?kind=testimonial&id=${t.id}`, { method: 'DELETE' });
                            await loadData();
                          }}
                          className="text-red-600 hover:underline shrink-0"
                        >
                          Delete
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* Students */}
            {tab === 'students' && (
              <div className="bg-white border border-slate-200 rounded-lg overflow-x-auto">
                <table className="w-full text-left text-xs min-w-[640px]">
                  <thead className="bg-[#F5F8FC] border-b border-slate-200 text-slate-600">
                    <tr>
                      <th className="p-3">Name</th>
                      <th className="p-3">Email</th>
                      <th className="p-3">Phone</th>
                      <th className="p-3">Location</th>
                      <th className="p-3">Role</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {data.students.map((st) => (
                      <tr key={st.id}>
                        <td className="p-3 font-semibold text-[#102A56]">{st.name}</td>
                        <td className="p-3 text-slate-600">{st.email}</td>
                        <td className="p-3 tabular-nums">{st.phone || '—'}</td>
                        <td className="p-3 text-slate-600">
                          {[st.city, st.state].filter(Boolean).join(', ') || '—'}
                        </td>
                        <td className="p-3 font-semibold text-[#2563EB]">{st.role}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* SEO Metadata */}
            {tab === 'seo' && (
              <div className="space-y-6">
                <form
                  onSubmit={handleSaveSeo}
                  className="bg-white border border-slate-200 rounded-lg p-6 space-y-3 text-xs"
                >
                  <h2 className="text-base font-bold text-[#102A56]">
                    Update Page SEO Metadata
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input required placeholder="/path (e.g. /colleges)" value={newSeo.pagePath} onChange={(e) => setNewSeo({ ...newSeo, pagePath: e.target.value })} className="px-3 py-2 border border-slate-300 rounded" />
                    <input required placeholder="Page Title" value={newSeo.title} onChange={(e) => setNewSeo({ ...newSeo, title: e.target.value })} className="px-3 py-2 border border-slate-300 rounded" />
                  </div>
                  <textarea required rows={2} placeholder="Meta Description (120–160 chars)" value={newSeo.metaDescription} onChange={(e) => setNewSeo({ ...newSeo, metaDescription: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded" />
                  <button type="submit" className="px-4 py-2 font-semibold bg-[#2563EB] text-white rounded">
                    Save SEO Entry
                  </button>
                </form>

                <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-100">
                  {data.seoPages.map((p) => (
                    <div key={p.id} className="p-4 text-xs space-y-1">
                      <p className="font-mono font-semibold text-[#2563EB]">{p.pagePath}</p>
                      <p className="font-bold text-[#102A56]">{p.title}</p>
                      <p className="text-slate-600">{p.metaDescription}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
