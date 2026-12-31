# Rudra Campus — Complete Project Structure

All files for **Rudra Campus** live together in this single unified Next.js 15 App Router project (PostgreSQL + Drizzle ORM + Firebase Google Sign-In).

## Pages (`app/`)
- `app/layout.tsx` — Root layout, Google Fonts (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`), SEO metadata, JSON-LD, Header, Footer, WhatsApp button
- `app/globals.css` — Tailwind v4 theme palette & typography tokens
- `app/page.tsx` — Homepage (Hero, Search, 12 Course Streams, Featured Colleges, Helpline Call Now, Explore By State, Why Choose, How It Works, Scholarships, Study Abroad, Verified Testimonials, Articles, FAQ)
- `app/about/page.tsx` — About Us
- `app/colleges/page.tsx` — Explore Colleges (multi-filter directory)
- `app/colleges/[slug]/page.tsx` — College Details + Enquiry Form + Compare/Save
- `app/compare/page.tsx` — Compare up to 3 Colleges Side by Side
- `app/courses/page.tsx` — Courses Directory
- `app/courses/[slug]/page.tsx` — Course Details + Related Colleges + Helpline
- `app/universities/page.tsx` — Universities Grouped by Type
- `app/scholarships/page.tsx` — Scholarships & Financial Aid Guide
- `app/study-abroad/page.tsx` — Study Abroad Portal
- `app/career-guidance/page.tsx` — Career Counselling
- `app/admission-assistance/page.tsx` — Admission Assistance & Smart Enquiry
- `app/articles/page.tsx` — Education News & Articles
- `app/articles/[slug]/page.tsx` — Blog Details
- `app/contact/page.tsx` — Contact Us (`9693902085`, `8102989406`, WhatsApp)
- `app/faq/page.tsx` — Frequently Asked Questions
- `app/privacy-policy/page.tsx` — Privacy Policy
- `app/terms/page.tsx` — Terms & Conditions
- `app/disclaimer/page.tsx` — Disclaimer
- `app/login/page.tsx` — Student & Admin Login (Google Sign-In)
- `app/register/page.tsx` — Student Registration
- `app/dashboard/page.tsx` — Student Dashboard (Profile, Saved Colleges, Enquiries, Checklists)
- `app/admin/page.tsx` — Admin Dashboard (Leads + CSV Export, Colleges CRUD + Inline Photo URL Update, Courses, Scholarships, Articles, Verified Testimonials, Students, SEO Metadata)
- `app/sitemap.ts` — Dynamic XML sitemap (`/sitemap.xml`)
- `app/robots.ts` — Robots rules (`/robots.txt`)

## Backend API Routes (`app/api/`)
- `app/api/colleges/route.ts` — Filtered college directory listing
- `app/api/colleges/[slug]/route.ts` — Single college detail
- `app/api/courses/route.ts` — Filtered courses listing
- `app/api/courses/[slug]/route.ts` — Single course + related colleges
- `app/api/scholarships/route.ts` — Scholarships listing
- `app/api/articles/route.ts` — Published articles listing
- `app/api/articles/[slug]/route.ts` — Single article detail
- `app/api/testimonials/route.ts` — Published verified testimonials only
- `app/api/enquiries/route.ts` — Validated enquiry submission + Lead ID + Duplicate Detection
- `app/api/student/me/route.ts` — Authenticated student profile, enquiries, saved colleges
- `app/api/student/saved/route.ts` — Save / remove favourite colleges
- `app/api/admin/overview/route.ts` — Admin stats & records (admin RBAC)
- `app/api/admin/enquiries/route.ts` — Lead status management & CSV export (admin RBAC)
- `app/api/admin/colleges/route.ts` — Colleges CRUD (admin RBAC)
- `app/api/admin/courses/route.ts` — Courses CRUD (admin RBAC)
- `app/api/admin/content/route.ts` — Scholarships, articles, testimonials, SEO metadata CRUD (admin RBAC)

## Reusable UI Components (`components/`)
- `components/AppProviders.tsx` — Auth, profile, saved colleges, and compare state
- `components/SiteHeader.tsx` — Top helpline bar (`9693902085` | `8102989406`) + responsive navbar
- `components/SiteFooter.tsx` — Full footer with helplines, courses, links, legal
- `components/FloatingWhatsApp.tsx` — Floating WhatsApp button (`9693902085`)
- `components/HeroSearch.tsx` — Smart search bar
- `components/CollegeCard.tsx` — College card with View Details, Compare, Save, Enquire Now
- `components/CollegeDirectoryClient.tsx` — Interactive 9-filter college directory
- `components/CollegeDetailActions.tsx` — Compare, Save, WhatsApp, and Call actions
- `components/EnquiryForm.tsx` — Validated admission enquiry form
- `components/FaqAccordion.tsx` — Accessible FAQ accordion
- `components/CampusImage.tsx` — Resilient image loader with fallback
- `components/PageHeader.tsx` — Shared inner page banner

## Database & Libraries (`src/`)
- `src/db/schema.ts` — Drizzle PostgreSQL schema (9 tables)
- `src/db/index.ts` — Cloud SQL `pg.Pool` connection pool
- `src/db/drizzle.config.ts` — Drizzle Kit config
- `src/db/seed-data.ts` — Sample courses, scholarships, articles, SEO pages, abroad demos
- `src/db/universities-50.ts` — All 50 requested Indian universities & colleges
- `src/db/seed.ts` — Idempotent auto-seeding helper
- `src/lib/constants.ts` — Helplines, brand info, image paths, streams, Indian states
- `src/lib/firebase.ts` — Client-side Firebase Auth helper
- `src/lib/firebase-admin.ts` — Server-side Firebase Admin verifier
- `src/lib/auth-server.ts` — RBAC, CSV sanitization, and safe URL helpers

## Campus Image Assets (`public/images/`)
- `hero_campus_1798695857057.jpg`
- `campus_engineering_1798695857636.jpg`
- `campus_medical_1798695858120.jpg`
- `campus_management_1798695858209.jpg`
- `study_abroad_1798695858290.jpg`
- `counselling_session_1798695859742.jpg`
- `campus_himalayan_1798698632095.jpg`
- `campus_rajasthan_1798698630912.jpg`
- `campus_heritage_bihar_1798698631668.jpg`
- `campus_gujarat_modern_1798698633695.jpg`
- `campus_punjab_green_1798698631184.jpg`

## Config Files
- `package.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `eslint.config.mjs`, `.eslintrc.json`, `.env.example`, `metadata.json`
- `lib/utils.ts`, `hooks/use-mobile.ts`
