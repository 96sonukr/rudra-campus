'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { RotateCcw, Scale, Search } from 'lucide-react';
import type { CollegeRow } from '@/src/db/schema';
import { COURSE_STREAMS, INDIAN_STATES } from '@/src/lib/constants';
import { CollegeCard } from './CollegeCard';
import { useApp } from './AppProviders';

interface Props {
  initialColleges: CollegeRow[];
  abroadOnly?: boolean;
}

export function CollegeDirectoryClient({ initialColleges, abroadOnly = false }: Props) {
  const sp = useSearchParams();
  const router = useRouter();
  const { compareSlugs } = useApp();

  const [q, setQ] = useState(sp.get('q') ?? '');
  const [state, setState] = useState(sp.get('state') ?? 'All');
  const [city, setCity] = useState(sp.get('city') ?? '');
  const [course, setCourse] = useState(sp.get('course') ?? 'All');
  const [type, setType] = useState(sp.get('type') ?? 'All');
  const [universityType, setUniversityType] = useState(sp.get('universityType') ?? 'All');
  const [feeMax, setFeeMax] = useState(sp.get('feeMax') ?? '');
  const [accreditation, setAccreditation] = useState(sp.get('accreditation') ?? 'All');
  const [approval, setApproval] = useState(sp.get('approval') ?? 'All');
  const [admissionStatus, setAdmissionStatus] = useState(
    sp.get('admissionStatus') ?? 'All',
  );

  const [items, setItems] = useState<CollegeRow[]>(
    abroadOnly ? initialColleges.filter((c) => c.isStudyAbroad) : initialColleges,
  );
  const [loading, setLoading] = useState(false);

  const uniTypes = useMemo(() => {
    const set = new Set<string>();
    initialColleges.forEach((c) => set.add(c.universityType));
    return Array.from(set).sort();
  }, [initialColleges]);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (q.trim()) params.set('q', q.trim());
        if (state !== 'All') params.set('state', state);
        if (city.trim()) params.set('city', city.trim());
        if (course !== 'All') params.set('course', course);
        if (type !== 'All') params.set('type', type);
        if (universityType !== 'All') params.set('universityType', universityType);
        if (feeMax) params.set('feeMax', feeMax);
        if (accreditation !== 'All') params.set('accreditation', accreditation);
        if (approval !== 'All') params.set('approval', approval);
        if (admissionStatus !== 'All') params.set('admissionStatus', admissionStatus);
        if (abroadOnly) params.set('abroad', 'true');

        const res = await fetch(`/api/colleges?${params.toString()}`, {
          signal: controller.signal,
        });
        if (res.ok) {
          const data = await res.json();
          setItems(data.colleges ?? []);
        }
      } catch {
        // Ignore aborted
      } finally {
        setLoading(false);
      }
    }, 180);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [
    q,
    state,
    city,
    course,
    type,
    universityType,
    feeMax,
    accreditation,
    approval,
    admissionStatus,
    abroadOnly,
  ]);

  function resetAll() {
    setQ('');
    setState('All');
    setCity('');
    setCourse('All');
    setType('All');
    setUniversityType('All');
    setFeeMax('');
    setAccreditation('All');
    setApproval('All');
    setAdmissionStatus('All');
    router.replace(abroadOnly ? '/study-abroad' : '/colleges');
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Filter Sidebar */}
        <aside className="lg:col-span-3 bg-white border border-slate-200 rounded-lg p-5 space-y-4 lg:sticky lg:top-28">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h2 className="text-sm font-bold text-[#102A56]">Filter Institutions</h2>
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] hover:underline"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-slate-600">Search Keyword</span>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Name, course, city..."
                className="w-full pl-8 pr-3 py-2 text-xs border border-slate-300 rounded-md focus:border-[#2563EB] focus:outline-none"
              />
            </div>
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-slate-600">State / Country</span>
            <select
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md bg-white focus:border-[#2563EB] focus:outline-none"
            >
              <option value="All">All Locations</option>
              {INDIAN_STATES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
              <option value="United Kingdom">United Kingdom</option>
              <option value="Germany">Germany</option>
            </select>
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-slate-600">City</span>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g. Patna, Noida, Pune"
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:border-[#2563EB] focus:outline-none"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-slate-600">Course Stream</span>
            <select
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md bg-white focus:border-[#2563EB] focus:outline-none"
            >
              <option value="All">All Courses</option>
              {COURSE_STREAMS.map((c) => (
                <option key={c.slug} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-slate-600">Ownership Type</span>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md bg-white focus:border-[#2563EB] focus:outline-none"
            >
              <option value="All">Government & Private</option>
              <option value="Government">Government</option>
              <option value="Private">Private</option>
              <option value="Deemed">Deemed</option>
            </select>
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-slate-600">University Type</span>
            <select
              value={universityType}
              onChange={(e) => setUniversityType(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md bg-white focus:border-[#2563EB] focus:outline-none"
            >
              <option value="All">All Types</option>
              {uniTypes.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-slate-600">Annual Fee Ceiling</span>
            <select
              value={feeMax}
              onChange={(e) => setFeeMax(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md bg-white focus:border-[#2563EB] focus:outline-none"
            >
              <option value="">Any Fee Range</option>
              <option value="60000">Up to ₹60,000 / yr</option>
              <option value="120000">Up to ₹1,20,000 / yr</option>
              <option value="200000">Up to ₹2,00,000 / yr</option>
              <option value="500000">Up to ₹5,00,000 / yr</option>
            </select>
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-slate-600">Accreditation</span>
            <select
              value={accreditation}
              onChange={(e) => setAccreditation(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md bg-white focus:border-[#2563EB] focus:outline-none"
            >
              <option value="All">All</option>
              <option value="NAAC">NAAC</option>
              <option value="UGC">UGC</option>
              <option value="Awaiting">Awaiting Verification</option>
            </select>
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-slate-600">Regulatory Approval</span>
            <select
              value={approval}
              onChange={(e) => setApproval(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md bg-white focus:border-[#2563EB] focus:outline-none"
            >
              <option value="All">All Approvals</option>
              <option value="AICTE">AICTE</option>
              <option value="NMC">NMC</option>
              <option value="PCI">PCI</option>
              <option value="INC">INC</option>
              <option value="BCI">BCI</option>
              <option value="ICAR">ICAR</option>
            </select>
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-slate-600">Admission Status</span>
            <select
              value={admissionStatus}
              onChange={(e) => setAdmissionStatus(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md bg-white focus:border-[#2563EB] focus:outline-none"
            >
              <option value="All">All Statuses</option>
              <option value="Open 2026-27">Open 2026-27</option>
              <option value="Upcoming">Upcoming</option>
              <option value="Enquiry Open">Enquiry Open</option>
              <option value="Pending Verification">Pending Verification</option>
            </select>
          </label>
        </aside>

        {/* Results */}
        <div className="lg:col-span-9 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-slate-200">
            <p className="text-sm text-slate-700">
              Showing{' '}
              <span className="font-bold text-[#102A56] tabular-nums">{items.length}</span>{' '}
              {items.length === 1 ? 'institution' : 'institutions'}
              {loading ? ' · Updating…' : ''}
              <span className="text-slate-400"> · Demo data pending verification</span>
            </p>
            {compareSlugs.length > 0 && (
              <Link
                href="/compare"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#F6EFE0] border border-[#D6AD60] text-[#102A56] rounded-md"
              >
                <Scale className="w-3.5 h-3.5" />
                <span>Compare Selected ({compareSlugs.length})</span>
              </Link>
            )}
          </div>

          {items.length === 0 ? (
            <div className="bg-[#F5F8FC] border border-slate-200 rounded-lg p-12 text-center space-y-3">
              <p className="text-base font-bold text-[#102A56]">
                No matching colleges found
              </p>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Try clearing a filter or broadening your search term to explore available
                sample institutions.
              </p>
              <button
                type="button"
                onClick={resetAll}
                className="px-4 py-2 text-sm font-semibold bg-[#2563EB] text-white rounded-md"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {items.map((college) => (
                <CollegeCard key={college.id} college={college} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
