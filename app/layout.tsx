import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { AppProviders } from '@/components/AppProviders';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { BRAND } from '@/src/lib/constants';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono-code',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Rudra Campus – College Discovery, Admissions & Career Guidance',
  description:
    'Discover colleges across India and abroad, compare courses, check admission eligibility, and speak with Rudra Campus counsellors at 9693902085 or 8102989406.',
  openGraph: {
    title: 'Rudra Campus – College Discovery, Admissions & Career Guidance',
    description:
      'Your Future. Our Guidance. Your Success. Explore colleges, compare universities, understand admissions, and get free career counselling.',
    type: 'website',
    siteName: 'Rudra Campus',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rudra Campus – College Discovery, Admissions & Career Guidance',
    description:
      'Explore colleges across India and abroad, compare courses, and get personalised admission guidance from Rudra Campus.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: BRAND.shortName,
    description: BRAND.tagline,
    telephone: [BRAND.helpline1Display, BRAND.helpline2Display],
    email: BRAND.email,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: `+91-${BRAND.helpline1}`,
        contactType: 'admissions',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
      {
        '@type': 'ContactPoint',
        telephone: `+91-${BRAND.helpline2}`,
        contactType: 'admissions',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body suppressHydrationWarning className="min-h-screen flex flex-col bg-white text-[#172033]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <AppProviders>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <FloatingWhatsApp />
        </AppProviders>
      </body>
    </html>
  );
}
