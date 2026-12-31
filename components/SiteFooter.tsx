import Link from 'next/link';
import { GraduationCap, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND, COURSE_STREAMS } from '@/src/lib/constants';

export function SiteFooter() {
  return (
    <footer className="bg-[#102A56] text-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-lg bg-white/10 text-[#D6AD60] flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </span>
              <span className="font-display font-bold text-lg tracking-tight text-white">
                {BRAND.name}
              </span>
            </Link>
            <p className="text-sm text-[#D6AD60] font-medium">{BRAND.tagline}</p>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Independent education consultancy helping students after Class 10th, Class 12th,
              Diploma, and Graduation discover colleges, compare courses, and prepare complete
              admission applications across India and abroad.
            </p>
            <div className="pt-2 space-y-2 text-sm">
              <a
                href={BRAND.helpline1Href}
                className="flex items-center gap-2 text-white hover:text-[#D6AD60] transition-colors font-medium tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#D6AD60] shrink-0" />
                <span>Helpline 1: {BRAND.helpline1Display}</span>
              </a>
              <a
                href={BRAND.helpline2Href}
                className="flex items-center gap-2 text-white hover:text-[#D6AD60] transition-colors font-medium tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#D6AD60] shrink-0" />
                <span>Helpline 2: {BRAND.helpline2Display}</span>
              </a>
              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#D6AD60] hover:text-white transition-colors font-medium"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp: {BRAND.helpline1}</span>
              </a>
              <p className="flex items-center gap-2 text-slate-300">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{BRAND.email}</span>
              </p>
              <p className="flex items-center gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{BRAND.officeLocation}</span>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              {[
                { href: '/', label: 'Home' },
                { href: '/colleges', label: 'Explore Colleges' },
                { href: '/universities', label: 'Universities' },
                { href: '/compare', label: 'Compare Colleges' },
                { href: '/scholarships', label: 'Scholarships' },
                { href: '/study-abroad', label: 'Study Abroad' },
                { href: '/career-guidance', label: 'Career Guidance' },
                { href: '/articles', label: 'Education Articles' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-[#D6AD60] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Courses */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Popular Courses</h3>
            <ul className="grid grid-cols-1 gap-2 text-sm text-slate-300">
              {COURSE_STREAMS.slice(0, 8).map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/courses/${c.slug}`}
                    className="hover:text-[#D6AD60] transition-colors"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Important Pages & Legal */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Important Pages</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              {[
                { href: '/admission-assistance', label: 'Admission Assistance' },
                { href: '/about', label: 'About Us' },
                { href: '/contact', label: 'Contact Us' },
                { href: '/faq', label: 'FAQ' },
                { href: '/login', label: 'Student Login' },
                { href: '/register', label: 'Student Registration' },
                { href: '/dashboard', label: 'Student Dashboard' },
                { href: '/admin', label: 'Admin Portal' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-[#D6AD60] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-300">
          <div className="space-y-1">
            <p>© {new Date().getFullYear()} Rudra Campus. All rights reserved.</p>
            <p className="text-slate-400">
              Sample college listings are clearly marked as demo data. Always confirm official
              fees, approvals, and dates on university or regulatory websites.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/disclaimer" className="hover:text-white transition-colors">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
