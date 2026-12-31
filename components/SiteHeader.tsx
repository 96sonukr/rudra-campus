'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {
  ChevronDown,
  GraduationCap,
  Menu,
  MessageCircle,
  Phone,
  Scale,
  User,
  X,
} from 'lucide-react';
import { BRAND } from '@/src/lib/constants';
import { useApp } from './AppProviders';

const PRIMARY_NAV = [
  { href: '/', label: 'Home' },
  { href: '/colleges', label: 'Explore Colleges' },
  { href: '/courses', label: 'Courses' },
  { href: '/universities', label: 'Universities' },
  { href: '/scholarships', label: 'Scholarships' },
  { href: '/study-abroad', label: 'Study Abroad' },
];

const MORE_NAV = [
  { href: '/career-guidance', label: 'Career Guidance' },
  { href: '/admission-assistance', label: 'Admission Assistance' },
  { href: '/articles', label: 'Education Articles' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
  { href: '/faq', label: 'FAQ' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { firebaseUser, profile, compareSlugs } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-200/90">
      {/* Top Official Helpline Contact Bar */}
      <div className="bg-[#102A56] text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-5 min-w-0">
            <span className="hidden md:inline text-slate-300 whitespace-nowrap shrink-0">
              Admission Helpline:
            </span>
            <a
              href={BRAND.helpline1Href}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#D6AD60] transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#D6AD60] shrink-0" />
              <span>{BRAND.helpline1}</span>
            </a>
            <span className="text-white/30" aria-hidden="true">|</span>
            <a
              href={BRAND.helpline2Href}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#D6AD60] transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#D6AD60] shrink-0" />
              <span>{BRAND.helpline2}</span>
            </a>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden lg:inline text-slate-300 whitespace-nowrap">
              {BRAND.counselHours}
            </span>
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-[#D6AD60] hover:text-white font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Help</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 shrink-0 group"
          onClick={() => setMobileOpen(false)}
        >
          <span className="w-9 h-9 rounded-lg bg-[#102A56] text-[#D6AD60] flex items-center justify-center shrink-0">
            <GraduationCap className="w-5 h-5" />
          </span>
          <span className="font-display font-bold text-lg tracking-tight text-[#102A56] whitespace-nowrap">
            RUDRA CAMPUS
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-5 text-sm font-medium text-[#172033]">
          {PRIMARY_NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#2563EB] ${
                  active ? 'text-[#2563EB] font-semibold' : 'text-slate-700'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/career-guidance"
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#2563EB] ${
              pathname === '/career-guidance' ? 'text-[#2563EB] font-semibold' : 'text-slate-700'
            }`}
          >
            Career Guidance
          </Link>
          <div className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              onBlur={() => setTimeout(() => setMoreOpen(false), 160)}
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-slate-700 hover:text-[#2563EB] transition-colors"
            >
              <span>More</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {moreOpen && (
              <div className="absolute right-0 mt-2 w-52 bg-white border border-slate-200 rounded-lg shadow-lg py-1.5 z-50">
                {MORE_NAV.slice(1).map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-4 py-2 text-sm text-slate-700 hover:bg-[#F5F8FC] hover:text-[#102A56]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          {compareSlugs.length > 0 && (
            <Link
              href="/compare"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#102A56] bg-[#F5F8FC] border border-slate-200 rounded-md hover:border-[#2563EB] transition-colors whitespace-nowrap shrink-0"
            >
              <Scale className="w-3.5 h-3.5" />
              <span className="tabular-nums">Compare ({compareSlugs.length})</span>
            </Link>
          )}

          {firebaseUser ? (
            <Link
              href={profile?.role === 'admin' ? '/admin' : '/dashboard'}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#102A56] hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0"
            >
              <User className="w-3.5 h-3.5" />
              <span>{profile?.role === 'admin' ? 'Admin Panel' : 'Dashboard'}</span>
            </Link>
          ) : (
            <Link
              href="/login"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#102A56] hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0"
            >
              <User className="w-3.5 h-3.5" />
              <span>Student Login</span>
            </Link>
          )}

          <Link
            href="/admission-assistance"
            className="hidden sm:inline-flex items-center px-4 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#102A56] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            Apply Now
          </Link>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="xl:hidden p-2 rounded-md text-[#102A56] hover:bg-[#F5F8FC] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
            {[...PRIMARY_NAV, ...MORE_NAV].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`px-3 py-2.5 rounded-md text-sm font-medium ${
                  pathname === item.href
                    ? 'bg-[#F5F8FC] text-[#2563EB]'
                    : 'text-slate-700 hover:bg-[#F5F8FC]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
            <Link
              href={firebaseUser ? (profile?.role === 'admin' ? '/admin' : '/dashboard') : '/login'}
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center px-4 py-2.5 text-sm font-semibold border border-slate-300 rounded-md text-[#102A56]"
            >
              {firebaseUser
                ? profile?.role === 'admin'
                  ? 'Admin Panel'
                  : 'Student Dashboard'
                : 'Student Login'}
            </Link>
            <Link
              href="/admission-assistance"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center px-4 py-2.5 text-sm font-semibold bg-[#2563EB] text-white rounded-md"
            >
              Apply Now
            </Link>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-600">
            <a href={BRAND.helpline1Href} className="inline-flex items-center gap-1.5 font-semibold text-[#102A56] tabular-nums">
              <Phone className="w-3.5 h-3.5 text-[#2563EB]" />
              {BRAND.helpline1Display}
            </a>
            <a href={BRAND.helpline2Href} className="inline-flex items-center gap-1.5 font-semibold text-[#102A56] tabular-nums">
              <Phone className="w-3.5 h-3.5 text-[#2563EB]" />
              {BRAND.helpline2Display}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
