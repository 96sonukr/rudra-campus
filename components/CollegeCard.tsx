'use client';

import Link from 'next/link';
import { Bookmark, MapPin, Scale } from 'lucide-react';
import { useState } from 'react';
import type { CollegeRow } from '@/src/db/schema';
import { CampusImage } from './CampusImage';
import { useApp } from './AppProviders';

interface CollegeCardProps {
  college: CollegeRow;
}

export function CollegeCard({ college }: CollegeCardProps) {
  const { compareSlugs, toggleCompare, savedIds, toggleSaveCollege, firebaseUser } = useApp();
  const [savingNote, setSavingNote] = useState('');
  const inCompare = compareSlugs.includes(college.slug);
  const isSaved = savedIds.includes(college.id);

  async function handleSave() {
    if (!firebaseUser) {
      setSavingNote('Sign in to save');
      setTimeout(() => setSavingNote(''), 2400);
      return;
    }
    await toggleSaveCollege(college.id);
  }

  return (
    <article className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col hover:border-[#2563EB]/50 transition-colors">
      <div className="relative h-48 bg-[#102A56] overflow-hidden">
        <CampusImage
          src={college.imageUrl}
          alt={college.name}
          className="w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#102A56]/75 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-3">
          <div className="w-10 h-10 rounded-md bg-white text-[#102A56] font-display font-bold text-xs flex items-center justify-center shrink-0">
            {college.shortCode}
          </div>
          <span className="text-xs text-white/95 font-medium truncate">
            {college.type} · {college.admissionStatus}
          </span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <p className="text-xs text-[#2563EB] font-medium mb-1">
          {college.category}
          <span aria-hidden="true"> · </span>
          <span className="text-slate-500">{college.verificationStatus}</span>
        </p>

        <h3 className="text-base font-bold text-[#102A56] leading-snug line-clamp-2 mb-1.5">
          <Link href={`/colleges/${college.slug}`} className="hover:text-[#2563EB] transition-colors">
            {college.name}
          </Link>
        </h3>

        <p className="flex items-center gap-1.5 text-xs text-slate-600 mb-4">
          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="truncate">
            {college.city}, {college.state}
          </span>
        </p>

        <dl className="space-y-2 text-xs border-t border-slate-100 pt-3.5 mb-5 flex-1">
          <div className="flex justify-between gap-3">
            <dt className="text-slate-500 shrink-0">Courses</dt>
            <dd className="text-slate-800 font-medium text-right line-clamp-1">
              {college.coursesSummary}
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-slate-500 shrink-0">Annual Fees</dt>
            <dd className="text-[#102A56] font-semibold text-right tabular-nums">
              {college.annualFeeDisplay}
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-slate-500 shrink-0">Approval</dt>
            <dd className="text-slate-700 text-right line-clamp-1">{college.approval}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-slate-500 shrink-0">Accreditation</dt>
            <dd className="text-slate-700 text-right line-clamp-1">
              {college.accreditation}
            </dd>
          </div>
        </dl>

        <div className="flex items-center gap-2 pt-1">
          <Link
            href={`/colleges/${college.slug}`}
            className="flex-1 text-center px-3 py-2 text-xs font-semibold text-white bg-[#102A56] hover:bg-[#2563EB] rounded-md transition-colors whitespace-nowrap"
          >
            View Details
          </Link>
          <button
            type="button"
            onClick={() => toggleCompare(college.slug)}
            aria-label={`Compare ${college.name}`}
            className={`inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap ${
              inCompare
                ? 'bg-[#F6EFE0] border-[#D6AD60] text-[#102A56]'
                : 'border-slate-300 text-slate-700 hover:border-[#2563EB]'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            <span>{inCompare ? 'Added' : 'Compare'}</span>
          </button>
          <button
            type="button"
            onClick={handleSave}
            title={savingNote || (isSaved ? 'Remove from saved' : 'Save college')}
            aria-label={isSaved ? 'Remove from saved' : 'Save college'}
            className={`p-2 rounded-md border transition-colors ${
              isSaved
                ? 'border-[#2563EB] text-[#2563EB] bg-blue-50'
                : 'border-slate-300 text-slate-600 hover:border-[#2563EB]'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>
        {savingNote && (
          <p className="text-[11px] text-[#2563EB] mt-1.5 text-right">{savingNote}</p>
        )}
        <div className="mt-2.5 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
          <Link
            href={`/admission-assistance?college=${encodeURIComponent(college.name)}&course=${encodeURIComponent(college.category)}`}
            className="font-semibold text-[#2563EB] hover:underline"
          >
            Enquire Now
          </Link>
          <span className="text-slate-400">Free Guidance</span>
        </div>
      </div>
    </article>
  );
}
