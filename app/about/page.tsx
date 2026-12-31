import Link from 'next/link';
import type { Metadata } from 'next';
import { Phone } from 'lucide-react';
import { BRAND, IMAGES } from '@/src/lib/constants';
import { PageHeader } from '@/components/PageHeader';
import { CampusImage } from '@/components/CampusImage';

export const metadata: Metadata = {
  title: 'About Us – Rudra Campus',
  description:
    'Learn about Rudra Campus mission, transparent verification standards, and student-first admission counselling.',
};

export default function AboutPage() {
  return (
    <div className="bg-[#F5F8FC] min-h-screen pb-20">
      <PageHeader
        breadcrumb="About Us"
        title="About Rudra Campus"
        subtitle={BRAND.tagline}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 p-8 sm:p-12 space-y-5 flex flex-col justify-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#102A56]">
              Helping Students Make Informed Higher-Education Decisions
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Rudra Campus is an education consultancy, college discovery, and career
              counselling platform built for Indian students and parents — from Class 10th
              and Class 12th graduates to Diploma, undergraduate, postgraduate, and
              study-abroad applicants.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Our operating standard is simple: never invent college rankings, placement
              percentages, approvals, or fake reviews. Whenever an institution record is a
              demo sample or awaits official confirmation, we label it openly so families
              can verify final details directly on official university and regulatory
              portals.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/admission-assistance"
                className="px-5 py-2.5 text-sm font-semibold bg-[#2563EB] text-white rounded-md hover:bg-[#102A56]"
              >
                Request Counselling
              </Link>
              <a
                href={BRAND.helpline1Href}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold border border-[#102A56] text-[#102A56] rounded-md tabular-nums"
              >
                <Phone className="w-4 h-4" />
                <span>{BRAND.helpline1Display}</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-6 min-h-[280px]">
            <CampusImage
              src={IMAGES.heroCampus}
              alt="Rudra Campus academic mission"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
