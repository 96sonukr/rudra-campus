'use client';

import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface CampusImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function CampusImage({ src, alt, className = '' }: CampusImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#102A56] text-white/80 p-6 text-center ${className}`}
      >
        <Building2 className="w-8 h-8 text-[#D6AD60] mb-2" />
        <span className="text-xs font-medium tracking-wide text-slate-200 max-w-[200px]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
