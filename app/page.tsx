import Link from 'next/link';
import { and, asc, desc, eq } from 'drizzle-orm';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  ClipboardCheck,
  Compass,
  FileText,
  FlaskConical,
  Globe2,
  GraduationCap,
  HeartPulse,
  Hotel,
  Layers,
  Laptop,
  MessageCircle,
  Phone,
  Scale,
  Sprout,
  Stethoscope,
  Briefcase,
} from 'lucide-react';
import { db } from '@/src/db/index.ts';
import { articles, colleges, scholarships, testimonials } from '@/src/db/schema.ts';
import { ensureDatabaseSeeded } from '@/src/db/seed.ts';
import { BRAND, COURSE_STREAMS, HOME_FAQS, IMAGES, INDIAN_STATES } from '@/src/lib/constants';
import { HeroSearch } from '@/components/HeroSearch';
import { CollegeCard } from '@/components/CollegeCard';
import { CampusImage } from '@/components/CampusImage';
import { FaqAccordion } from '@/components/FaqAccordion';

export const dynamic = 'force-dynamic';

const STREAM_ICONS = [
  Building2,
  Stethoscope,
  HeartPulse,
  FlaskConical,
  ClipboardCheck,
  Briefcase,
  Laptop,
  Scale,
  Sprout,
  Hotel,
  Layers,
  Globe2,
];

const WHY_CHOOSE = [
  {
    num: '01',
    title: 'Personalised Career Guidance',
    desc: 'Structured discussions aligned to your Class 10th, 12th, Diploma, or graduate stream, strengths, and budget.',
  },
  {
    num: '02',
    title: 'Transparent College Discovery',
    desc: 'Every sample listing separates verified facts from items awaiting official confirmation — zero fabricated ratings.',
  },
  {
    num: '03',
    title: 'Admission Assistance',
    desc: 'Clear walkthroughs of entrance exams, central counselling portals, timelines, and application steps.',
  },
  {
    num: '04',
    title: 'Side-by-Side Course Comparison',
    desc: 'Compare up to three institutions across fees, approvals, accreditation, and location in one view.',
  },
  {
    num: '05',
    title: 'Scholarship Guidance',
    desc: 'Practical overviews of central schemes, state portals, and student credit card eligibility.',
  },
  {
    num: '06',
    title: 'Documentation Support',
    desc: 'Checklist readiness for marksheets, domicile/income certificates, counselling forms, and overseas SOPs.',
  },
  {
    num: '07',
    title: 'Dedicated Student Support',
    desc: 'Reach counsellors directly on 9693902085, 8102989406, WhatsApp, or your tracked Student Dashboard.',
  },
];

const HOW_IT_WORKS = [
  { step: 'Step 1', title: 'Search Your Course', desc: 'Pick Engineering, Medical, Management, Diploma, or Study Abroad.' },
  { step: 'Step 2', title: 'Explore Colleges', desc: 'Filter institutions by state, fee range, type, and approval notes.' },
  { step: 'Step 3', title: 'Compare Universities', desc: 'Shortlist up to three options side by side to review key trade-offs.' },
  { step: 'Step 4', title: 'Get Expert Guidance', desc: 'Call our helpline or submit an enquiry for honest counsellor review.' },
  { step: 'Step 5', title: 'Apply for Admission', desc: 'Verify official notices and submit complete applications on time.' },
];

export default async function HomePage() {
  await ensureDatabaseSeeded();

  const [featuredColleges, scholarshipRows, articleRows, verifiedTestimonials] =
    await Promise.all([
      db
        .select()
        .from(colleges)
        .orderBy(desc(colleges.isFeatured), asc(colleges.name))
        .limit(6),
      db.select().from(scholarships).orderBy(asc(scholarships.id)).limit(4),
      db
        .select()
        .from(articles)
        .where(eq(articles.isPublished, true))
        .orderBy(desc(articles.id))
        .limit(4),
      db
        .select()
        .from(testimonials)
        .where(
          and(eq(testimonials.isPublished, true), eq(testimonials.verifiedPermission, true)),
        )
        .orderBy(desc(testimonials.id))
        .limit(3),
    ]);

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#102A56] text-white overflow-hidden">
        <div className="absolute inset-0">
          <CampusImage
            src={IMAGES.heroCampus}
            alt="Modern Indian university campus architecture at golden hour"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1B38]/92 via-[#102A56]/80 to-[#102A56]/45" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="max-w-3xl space-y-6">
            <p className="text-sm font-medium text-[#D6AD60] tracking-wide">
              {BRAND.tagline}
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.1] text-white">
              Discover Your Future. Find Your Perfect College.
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              Explore top universities, compare courses, understand admission requirements and
              receive personalised career guidance across India and abroad.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/colleges"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#2563EB] hover:bg-[#1d4ed8] text-white rounded-md transition-colors whitespace-nowrap"
              >
                <span>Explore Colleges</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/admission-assistance"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-white text-[#102A56] hover:bg-[#F5F8FC] rounded-md transition-colors whitespace-nowrap"
              >
                <span>Free Counselling</span>
              </Link>
              <a
                href={BRAND.helpline1Href}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white border border-white/35 hover:border-[#D6AD60] hover:text-[#D6AD60] rounded-md transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#D6AD60]" />
                <span>Call {BRAND.helpline1}</span>
              </a>
            </div>
          </div>

          {/* Smart Search Bar */}
          <div className="mt-10 lg:mt-12 max-w-5xl">
            <HeroSearch />
            <p className="mt-3 text-xs text-slate-300">
              Note: Directory listings on this preview portal are clearly marked sample data
              for evaluation. Always verify official approvals and fees before applying.
            </p>
          </div>
        </div>
      </section>

      {/* 2. POPULAR COURSES */}
      <section className="py-16 sm:py-20 bg-[#F5F8FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-[#2563EB]">Academic Streams</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#102A56] tracking-tight">
                Popular Courses & Career Pathways
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Browse eligibility, duration, entrance exams, and career options across 12
                major disciplines.
              </p>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#102A56] whitespace-nowrap shrink-0"
            >
              <span>View all courses</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {COURSE_STREAMS.map((stream, index) => {
              const Icon = STREAM_ICONS[index % STREAM_ICONS.length];
              return (
                <Link
                  key={stream.slug}
                  href={`/courses/${stream.slug}`}
                  className="group bg-white border border-slate-200 hover:border-[#2563EB] rounded-lg p-5 transition-colors flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <Icon className="w-5 h-5 text-[#102A56] group-hover:text-[#2563EB] transition-colors shrink-0" />
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#2563EB] group-hover:translate-x-0.5 transition-all shrink-0" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-[#102A56] group-hover:text-[#2563EB] transition-colors">
                      {stream.name}
                    </h3>
                    <p className="text-xs font-medium text-[#2563EB]">{stream.countLabel}</p>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {stream.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. TOP COLLEGES & UNIVERSITIES */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-[#2563EB]">
                College Discovery · Sample Directory Data
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#102A56] tracking-tight">
                Featured Colleges & Universities
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Inspect fee ranges, statutory approval notes, and admission status — or add
                institutions to compare side by side.
              </p>
            </div>
            <Link
              href="/colleges"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#102A56] whitespace-nowrap shrink-0"
            >
              <span>Explore full directory</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredColleges.map((college) => (
              <CollegeCard key={college.id} college={college} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. NEED ADMISSION HELP? CALL NOW */}
      <section className="py-14 sm:py-16 bg-[#102A56] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-semibold text-[#D6AD60]">
              Direct Admission Helpline · {BRAND.counselHours}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Need Admission Help? Call Now
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Speak directly with a Rudra Campus admission counsellor for honest course
              mapping, official fee verification, and counselling portal timelines.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <a
              href={BRAND.helpline1Href}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold bg-[#D6AD60] text-[#102A56] hover:bg-[#e2be79] rounded-md transition-colors tabular-nums whitespace-nowrap"
            >
              <Phone className="w-4 h-4" />
              <span>{BRAND.helpline1Display}</span>
            </a>
            <a
              href={BRAND.helpline2Href}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold bg-white/10 text-white border border-white/25 hover:bg-white/20 rounded-md transition-colors tabular-nums whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#D6AD60]" />
              <span>{BRAND.helpline2Display}</span>
            </a>
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#15803D] text-white hover:bg-[#166534] rounded-md transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Call for Admission Guidance / WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 5. EXPLORE BY STATE */}
      <section className="py-16 sm:py-20 bg-[#F5F8FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-10">
            <p className="text-xs font-semibold text-[#2563EB]">India Discovery</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#102A56] tracking-tight">
              Explore Colleges by State
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Jump straight to filtered listings across major Indian higher-education hubs.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {INDIAN_STATES.map((st) => (
              <Link
                key={st}
                href={`/colleges?state=${encodeURIComponent(st)}`}
                className="bg-white border border-slate-200 hover:border-[#2563EB] hover:text-[#2563EB] rounded-md px-3.5 py-3 text-sm font-medium text-[#102A56] text-center transition-colors truncate"
              >
                {st}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE RUDRA CAMPUS */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
              <p className="text-xs font-semibold text-[#2563EB]">Why Rudra Campus</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#102A56] tracking-tight">
                Guidance Built on Clarity, Not Hype
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Students and parents deserve straight answers about eligibility, fees, and
                statutory recognition — without misleading placement claims or hidden
                incentives.
              </p>
              <div className="rounded-lg overflow-hidden border border-slate-200 aspect-[4/3]">
                <CampusImage
                  src={IMAGES.counselling}
                  alt="Rudra Campus academic counselling session with student and parent"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/about"
                  className="px-5 py-2.5 text-sm font-semibold border border-[#102A56] text-[#102A56] hover:bg-[#102A56] hover:text-white rounded-md transition-colors"
                >
                  About Rudra Campus
                </Link>
                <a
                  href={BRAND.helpline1Href}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-[#2563EB] hover:underline"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call for Admission Guidance</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-slate-200 border-t border-b border-slate-200">
              {WHY_CHOOSE.map((item) => (
                <div key={item.num} className="py-6 flex items-start gap-5">
                  <span className="font-mono text-sm font-semibold text-[#D6AD60] shrink-0 pt-0.5 tabular-nums">
                    {item.num}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-[#102A56]">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. HOW IT WORKS */}
      <section className="py-16 sm:py-20 bg-[#F5F8FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-12">
            <p className="text-xs font-semibold text-[#2563EB]">Admission Roadmap</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#102A56] tracking-tight">
              How It Works in Five Simple Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-slate-200 rounded-lg p-5 space-y-2.5"
              >
                <p className="text-xs font-semibold text-[#D6AD60]">{item.step}</p>
                <h3 className="text-base font-bold text-[#102A56]">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. SCHOLARSHIP SECTION */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-[#2563EB]">Financial Aid Guide</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#102A56] tracking-tight">
                Scholarships & Education Finance Support
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Understand eligibility rules, document checklists, and official government
                portals for scholarships and education loans.
              </p>
            </div>
            <Link
              href="/scholarships"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#102A56] whitespace-nowrap"
            >
              <span>Explore scholarships</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {scholarshipRows.map((sch) => (
              <article
                key={sch.id}
                className="border border-slate-200 rounded-lg p-6 space-y-3 hover:border-[#2563EB]/50 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <Award className="w-5 h-5 text-[#D6AD60] shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-500 text-right">{sch.category}</span>
                </div>
                <h3 className="text-lg font-bold text-[#102A56]">{sch.title}</h3>
                <p className="text-xs text-slate-500">
                  {sch.provider} · {sch.deadlineInfo}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">{sch.eligibility}</p>
                <p className="text-xs font-medium text-[#102A56] pt-1">
                  Support info: {sch.amountInfo}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. STUDY ABROAD SECTION */}
      <section className="py-16 sm:py-20 bg-[#F5F8FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 rounded-lg overflow-hidden border border-slate-200 min-h-[280px]">
              <CampusImage
                src={IMAGES.studyAbroad}
                alt="International university quadrangle in Europe for Study Abroad guidance"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-xs font-semibold text-[#2563EB]">Global Education Desk</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#102A56] tracking-tight">
                Study Abroad With Transparent Documentation Guidance
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Evaluate international degree pathways across the United Kingdom, Germany,
                Canada, Ireland, and NMC-compliant MBBS destinations. We assist with
                university shortlisting, SOP/LOR reviews, APS/language prep awareness, and
                visa document checklists.
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm text-slate-700 pt-1">
                <p className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span>Country & course shortlisting</span>
                </p>
                <p className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span>SOP & LOR review support</span>
                </p>
                <p className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span>Scholarship deadline tracking</span>
                </p>
                <p className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span>Visa document checklist</span>
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/study-abroad"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#102A56] hover:bg-[#2563EB] text-white rounded-md transition-colors"
                >
                  <span>Explore Study Abroad</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/admission-assistance?course=Study%20Abroad"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold border border-slate-300 text-[#102A56] hover:border-[#2563EB] rounded-md transition-colors bg-white"
                >
                  <span>Book Evaluation</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. VERIFIED STUDENT TESTIMONIALS */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-10">
            <p className="text-xs font-semibold text-[#2563EB]">Authenticity Commitment</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#102A56] tracking-tight">
              Verified Student Testimonials
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              We strictly publish feedback only from real students who have granted explicit
              written permission.
            </p>
          </div>

          {verifiedTestimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {verifiedTestimonials.map((t) => (
                <figure
                  key={t.id}
                  className="border border-slate-200 rounded-lg p-6 space-y-4 bg-[#F5F8FC]"
                >
                  <blockquote className="text-sm text-slate-700 leading-relaxed">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="pt-3 border-t border-slate-200">
                    <p className="text-sm font-bold text-[#102A56]">{t.studentName}</p>
                    <p className="text-xs text-slate-500">
                      {t.program} · {t.institution}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="border border-slate-200 rounded-lg p-8 bg-[#F5F8FC] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <h3 className="text-base font-bold text-[#102A56]">
                  No Placeholder Reviews Published
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Unlike typical portals, Rudra Campus never uses fabricated student quotes or
                  invented star ratings. Verified student stories appear here once reviewed
                  and published with permission through the Admin Dashboard.
                </p>
              </div>
              <Link
                href="/contact"
                className="px-5 py-2.5 text-sm font-semibold border border-[#102A56] text-[#102A56] hover:bg-[#102A56] hover:text-white rounded-md transition-colors whitespace-nowrap"
              >
                Speak With Our Desk
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 11. LATEST EDUCATION NEWS & ARTICLES */}
      <section className="py-16 sm:py-20 bg-[#F5F8FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-[#2563EB]">Guides & Updates</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#102A56] tracking-tight">
                Latest Education News & Articles
              </h2>
            </div>
            <Link
              href="/articles"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#102A56] whitespace-nowrap"
            >
              <span>Read all articles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {articleRows.map((art) => (
              <article
                key={art.id}
                className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col hover:border-[#2563EB]/50 transition-colors"
              >
                <div className="h-40 overflow-hidden bg-[#102A56]">
                  <CampusImage
                    src={art.imageUrl}
                    alt={art.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col space-y-2.5">
                  <p className="text-xs text-slate-500">
                    {art.category} · {art.publishedDate} · {art.readTime}
                  </p>
                  <h3 className="text-sm font-bold text-[#102A56] leading-snug line-clamp-2 flex-1">
                    <Link
                      href={`/articles/${art.slug}`}
                      className="hover:text-[#2563EB] transition-colors"
                    >
                      {art.title}
                    </Link>
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2">{art.summary}</p>
                  <Link
                    href={`/articles/${art.slug}`}
                    className="pt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline"
                  >
                    <span>Read guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-10">
            <p className="text-xs font-semibold text-[#2563EB]">Answers & Clarity</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#102A56] tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion items={HOME_FAQS} />
          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="text-sm font-semibold text-[#2563EB] hover:underline"
            >
              View all FAQs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
