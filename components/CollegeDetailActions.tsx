'use client';

import { Bookmark, MessageCircle, Phone, Scale } from 'lucide-react';
import { useState } from 'react';
import { BRAND } from '@/src/lib/constants';
import { useApp } from './AppProviders';

export function CollegeDetailActions({
  collegeId,
  slug,
  name,
}: {
  collegeId: number;
  slug: string;
  name: string;
}) {
  const { compareSlugs, toggleCompare, savedIds, toggleSaveCollege, firebaseUser } = useApp();
  const [notice, setNotice] = useState('');
  const inCompare = compareSlugs.includes(slug);
  const isSaved = savedIds.includes(collegeId);

  async function handleSave() {
    if (!firebaseUser) {
      setNotice('Please sign in via Student Login to save favourites.');
      return;
    }
    setNotice('');
    await toggleSaveCollege(collegeId);
  }

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => toggleCompare(slug)}
          className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-md border transition-colors ${
            inCompare
              ? 'bg-[#F6EFE0] border-[#D6AD60] text-[#102A56]'
              : 'bg-white border-slate-300 text-[#102A56] hover:border-[#2563EB]'
          }`}
        >
          <Scale className="w-4 h-4" />
          <span>{inCompare ? 'Added to Compare' : 'Add to Compare'}</span>
        </button>
        <button
          type="button"
          onClick={handleSave}
          className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-md border transition-colors ${
            isSaved
              ? 'bg-blue-50 border-[#2563EB] text-[#2563EB]'
              : 'bg-white border-slate-300 text-[#102A56] hover:border-[#2563EB]'
          }`}
        >
          <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
          <span>{isSaved ? 'Saved Favourite' : 'Save College'}</span>
        </button>
        <a
          href={`${BRAND.whatsappHref}%20Interested%20in:%20${encodeURIComponent(name)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[#15803D] text-white rounded-md hover:bg-[#166534] transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp Enquiry</span>
        </a>
        <a
          href={BRAND.helpline1Href}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[#102A56] text-white rounded-md hover:bg-[#2563EB] transition-colors tabular-nums"
        >
          <Phone className="w-4 h-4 text-[#D6AD60]" />
          <span>Call {BRAND.helpline1}</span>
        </a>
      </div>
      {notice && <p className="text-xs text-[#2563EB]">{notice}</p>}
    </div>
  );
}
