'use client';

import { MessageCircle } from 'lucide-react';
import { BRAND } from '@/src/lib/constants';

export function FloatingWhatsApp() {
  return (
    <a
      href={BRAND.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Rudra Campus on WhatsApp (9693902085)"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#15803D] hover:bg-[#166534] text-white shadow-lg px-4 py-3 text-sm font-semibold transition-transform hover:scale-[1.03]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp Guidance</span>
    </a>
  );
}
