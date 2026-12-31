import type { Metadata } from 'next';
import { Phone } from 'lucide-react';
import { BRAND, IMAGES } from '@/src/lib/constants';
import { PageHeader } from '@/components/PageHeader';
import { CampusImage } from '@/components/CampusImage';
import { EnquiryForm } from '@/components/EnquiryForm';

export const metadata: Metadata = {
  title: 'Career Counselling & Guidance – Rudra Campus',
  description:
    'One-to-one academic and career counselling after Class 10th, Class 12th, Diploma, and graduation with Rudra Campus.',
};

const TRACKS = [
  {
    title: 'After Class 10th',
    desc: 'Compare Class 11th Science/Commerce/Arts against Polytechnic Diploma and ITI vocational pathways.',
  },
  {
    title: 'After Class 12th (PCM)',
    desc: 'Map B.Tech, Architecture, BCA, Defence, Data Science, or integrated technology routes aligned with JEE / CUET / State CETs.',
  },
  {
    title: 'After Class 12th (PCB)',
    desc: 'Evaluate MBBS, BDS, AYUSH, B.Sc Nursing, Pharmacy, BMLT, BPT, Agriculture, and Biotech options realistically.',
  },
  {
    title: 'Commerce, Arts & Law',
    desc: 'Plan BBA, B.Com, BA LLB, Hotel Management, Economics, Media, and management entrance preparation.',
  },
  {
    title: 'Diploma & Lateral Entry',
    desc: 'Transition smoothly from Polytechnic Diploma or D.Pharm into 2nd-year B.Tech or B.Pharm programs.',
  },
  {
    title: 'Graduates & Working Professionals',
    desc: 'Compare MBA/PGDM, MCA, M.Tech, LLB, and overseas Master degree ROI carefully.',
  },
];

export default function CareerGuidancePage() {
  return (
    <div className="bg-[#F5F8FC] min-h-screen pb-20">
      <PageHeader
        breadcrumb="Career Guidance"
        title="Personalised Career Counselling"
        subtitle="Clarity for students and parents navigating stream selection, entrance exams, budgets, and degree choices."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TRACKS.map((t) => (
              <div
                key={t.title}
                className="bg-white border border-slate-200 rounded-lg p-5 space-y-2"
              >
                <h2 className="text-base font-bold text-[#102A56]">{t.title}</h2>
                <p className="text-xs text-slate-600 leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
          <div className="lg:col-span-6 rounded-lg overflow-hidden border border-slate-200 min-h-[300px]">
            <CampusImage
              src={IMAGES.counselling}
              alt="Student and parent receiving career counselling"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-[#102A56] text-white rounded-lg p-8 space-y-4">
            <h2 className="text-2xl font-bold">Speak With a Counsellor Directly</h2>
            <p className="text-sm text-slate-200 leading-relaxed">
              Prefer a phone conversation with both student and parent together? Call either
              official Rudra Campus helpline during working hours ({BRAND.counselHours}).
            </p>
            <div className="space-y-3 pt-2">
              <a
                href={BRAND.helpline1Href}
                className="flex items-center gap-2.5 px-4 py-3 bg-[#D6AD60] text-[#102A56] font-bold rounded-md text-sm tabular-nums"
              >
                <Phone className="w-4 h-4" />
                <span>Helpline 1: {BRAND.helpline1Display}</span>
              </a>
              <a
                href={BRAND.helpline2Href}
                className="flex items-center gap-2.5 px-4 py-3 bg-white/10 border border-white/25 text-white font-bold rounded-md text-sm tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#D6AD60]" />
                <span>Helpline 2: {BRAND.helpline2Display}</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm heading="Book a Free Career Counselling Session" />
          </div>
        </div>
      </div>
    </div>
  );
}
