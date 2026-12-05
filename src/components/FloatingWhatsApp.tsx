import { MessageCircle } from 'lucide-react';
import { buildWhatsAppEnquiryUrl } from '../data/siteConfig';

export function FloatingWhatsApp() {
  const url = buildWhatsAppEnquiryUrl(
    'Hello Deguyguy Graphics, I would like to enquire about a graphic design project.'
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Deguyguy Graphics on WhatsApp"
      className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 rounded-full bg-[#6D28D9] px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-[#111827]/25 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#5B21B6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9] sm:bottom-6 sm:right-6 sm:text-sm"
    >
      <MessageCircle className="h-4 w-4 shrink-0 text-[#A78BFA]" />
      <span className="whitespace-nowrap">Chat on WhatsApp</span>
    </a>
  );
}
