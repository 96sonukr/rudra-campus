'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { MapPin, Search } from 'lucide-react';
import { COURSE_STREAMS, INDIAN_STATES } from '@/src/lib/constants';

export function HeroSearch() {
  const router = useRouter();
  const [course, setCourse] = useState('');
  const [query, setQuery] = useState('');
  const [state, setState] = useState('');

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (course) params.set('course', course);
    if (state) params.set('state', state);
    const qs = params.toString();
    router.push(qs ? `/colleges?${qs}` : '/colleges');
  }

  return (
    <form
      onSubmit={handleSearch}
      className="bg-white rounded-lg p-2.5 shadow-xl border border-white/20 grid grid-cols-1 md:grid-cols-12 gap-2"
    >
      <div className="md:col-span-3 flex items-center gap-2 px-3 py-2 border-b md:border-b-0 md:border-r border-slate-200">
        <select
          aria-label="Filter by course stream"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          className="w-full text-sm text-[#172033] bg-transparent focus:outline-none"
        >
          <option value="">All Courses</option>
          {COURSE_STREAMS.map((c) => (
            <option key={c.slug} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="md:col-span-4 flex items-center gap-2 px-3 py-2 border-b md:border-b-0 md:border-r border-slate-200">
        <Search className="w-4 h-4 text-slate-400 shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search college, university or course…"
          className="w-full text-sm text-[#172033] placeholder:text-slate-400 bg-transparent focus:outline-none"
        />
      </div>

      <div className="md:col-span-3 flex items-center gap-2 px-3 py-2">
        <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
        <select
          aria-label="Filter by state"
          value={state}
          onChange={(e) => setState(e.target.value)}
          className="w-full text-sm text-[#172033] bg-transparent focus:outline-none"
        >
          <option value="">All Locations</option>
          {INDIAN_STATES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
          <option value="United Kingdom">United Kingdom</option>
          <option value="Germany">Germany</option>
        </select>
      </div>

      <button
        type="submit"
        className="md:col-span-2 bg-[#2563EB] hover:bg-[#102A56] text-white text-sm font-semibold px-4 py-3 rounded-md transition-colors whitespace-nowrap"
      >
        Search
      </button>
    </form>
  );
}
