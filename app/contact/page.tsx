import type { Metadata } from 'next';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND } from '@/src/lib/constants';
import { PageHeader } from '@/components/PageHeader';
import { EnquiryForm } from '@/components/EnquiryForm';

export const metadata: Metadata = {
  title: 'Contact Rudra Campus – 9693902085 / 8102989406',
  description:
    'Contact Rudra Campus official admission helplines at +91 96939 02085 or +91 81029 89406, WhatsApp, or submit an online enquiry.',
};

export default function ContactPage() {
  return (
    <div className="bg-[#F5F8FC] min-h-screen pb-20">
      <PageHeader
        breadcrumb="Contact Us"
        title="Contact Rudra Campus"
        subtitle="Speak directly with our admission guidance desk or send an online enquiry for a tracked callback."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-6">
            <h2 className="text-xl font-bold text-[#102A56]">
              Official Admission Helplines
            </h2>

            <div className="space-y-3">
              <a
                href={BRAND.helpline1Href}
                className="flex items-center gap-3 p-4 rounded-md bg-[#102A56] text-white hover:bg-[#2563EB] transition-colors"
              >
                <Phone className="w-5 h-5 text-[#D6AD60] shrink-0" />
                <div>
                  <p className="text-xs text-slate-300">Admission Helpline 1</p>
                  <p className="text-lg font-bold tabular-nums">{BRAND.helpline1Display}</p>
                </div>
              </a>

              <a
                href={BRAND.helpline2Href}
                className="flex items-center gap-3 p-4 rounded-md bg-[#102A56] text-white hover:bg-[#2563EB] transition-colors"
              >
                <Phone className="w-5 h-5 text-[#D6AD60] shrink-0" />
                <div>
                  <p className="text-xs text-slate-300">Admission Helpline 2</p>
                  <p className="text-lg font-bold tabular-nums">{BRAND.helpline2Display}</p>
                </div>
              </a>

              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-md bg-[#15803D] text-white hover:bg-[#166534] transition-colors"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                <div>
                  <p className="text-xs text-emerald-100">WhatsApp Guidance</p>
                  <p className="text-base font-bold tabular-nums">{BRAND.helpline1}</p>
                </div>
              </a>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-3 text-sm text-slate-600">
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#2563EB] shrink-0" />
                <span>{BRAND.email}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#2563EB] shrink-0" />
                <span>{BRAND.officeLocation}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#2563EB] shrink-0" />
                <span>{BRAND.counselHours}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <EnquiryForm heading="Send Us a Message" />
        </div>
      </div>
    </div>
  );
}
