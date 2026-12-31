'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Scale, Trash2 } from 'lucide-react';
import type { CollegeRow } from '@/src/db/schema';
import { PageHeader } from '@/components/PageHeader';
import { CampusImage } from '@/components/CampusImage';
import { useApp } from '@/components/AppProviders';

export default function ComparePage() {
  const { compareSlugs, toggleCompare, clearCompare } = useApp();
  const [colleges, setColleges] = useState<CollegeRow[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (compareSlugs.length === 0) return;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/colleges?slugs=${encodeURIComponent(compareSlugs.join(','))}`,
          { signal: controller.signal },
        );
        if (res.ok) {
          const d = await res.json();
          setColleges(d.colleges ?? []);
        }
      } catch {
        // Ignore aborted
      } finally {
        setLoading(false);
      }
    }, 0);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [compareSlugs]);

  const visibleColleges = compareSlugs.length === 0 ? [] : colleges;

  const rows: { label: string; get: (c: CollegeRow) => string }[] = [
    { label: 'Location', get: (c) => `${c.city}, ${c.state} (${c.country})` },
    { label: 'Stream / Category', get: (c) => c.category },
    { label: 'Ownership Type', get: (c) => c.type },
    { label: 'University Type', get: (c) => c.universityType },
    { label: 'Courses Offered', get: (c) => c.coursesSummary },
    { label: 'Annual Fees', get: (c) => c.annualFeeDisplay },
    { label: 'Accreditation', get: (c) => c.accreditation },
    { label: 'Approval Status', get: (c) => c.approval },
    { label: 'Admission Status', get: (c) => c.admissionStatus },
    { label: 'Verification Label', get: (c) => c.verificationStatus },
    { label: 'Eligibility', get: (c) => c.eligibility || 'Check official notice' },
    { label: 'Hostel Info', get: (c) => c.hostelInfo || 'Confirm with admissions desk' },
  ];

  return (
    <div className="bg-[#F5F8FC] min-h-screen pb-20">
      <PageHeader
        breadcrumb="Compare Colleges"
        title="Compare Colleges Side by Side"
        subtitle="Review up to three shortlisted institutions across fees, approvals, courses, and verification status."
        action={
          compareSlugs.length > 0 ? (
            <button
              type="button"
              onClick={clearCompare}
              className="px-4 py-2 text-xs font-semibold border border-white/30 text-white hover:border-[#D6AD60] rounded-md"
            >
              Clear Shortlist
            </button>
          ) : undefined
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {compareSlugs.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-lg p-12 text-center space-y-4">
            <Scale className="w-10 h-10 text-[#D6AD60] mx-auto" />
            <h2 className="text-xl font-bold text-[#102A56]">
              Your Comparison List Is Empty
            </h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Visit Explore Colleges and click <strong>Compare</strong> on up to three
              institutions to view a side-by-side matrix here.
            </p>
            <Link
              href="/colleges"
              className="inline-block px-5 py-2.5 text-sm font-semibold bg-[#2563EB] text-white rounded-md hover:bg-[#102A56]"
            >
              Explore Colleges
            </Link>
          </div>
        ) : loading ? (
          <div className="bg-white border border-slate-200 rounded-lg p-12 text-center text-sm text-slate-500">
            Loading comparison matrix…
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-lg overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="p-5 w-48 text-xs font-semibold text-slate-500 align-top">
                    Parameter
                  </th>
                  {visibleColleges.map((c) => (
                    <th key={c.id} className="p-5 align-top border-l border-slate-100">
                      <div className="space-y-3">
                        <div className="h-28 rounded-md overflow-hidden bg-[#102A56]">
                          <CampusImage
                            src={c.imageUrl}
                            alt={c.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <Link
                          href={`/colleges/${c.slug}`}
                          className="block text-sm font-bold text-[#102A56] hover:text-[#2563EB]"
                        >
                          {c.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleCompare(c.slug)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:underline"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {rows.map((row) => (
                  <tr key={row.label}>
                    <td className="p-4 text-xs font-semibold text-[#102A56] bg-[#F5F8FC]/60 align-top">
                      {row.label}
                    </td>
                    {visibleColleges.map((c) => (
                      <td
                        key={`${row.label}-${c.id}`}
                        className="p-4 text-xs text-slate-700 leading-relaxed align-top border-l border-slate-100"
                      >
                        {row.get(c)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
