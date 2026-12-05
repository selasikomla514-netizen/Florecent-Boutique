import React from 'react';
import { MessageCircle } from 'lucide-react';
import { generateGeneralInquiryWhatsAppUrl } from '../utils/whatsapp';

interface FloatingWhatsAppProps {
  whatsappNumber: string;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ whatsappNumber }) => {
  const whatsappUrl = generateGeneralInquiryWhatsAppUrl(
    whatsappNumber,
    'product availability and WhatsApp ordering'
  );

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 bg-[#FF7900] hover:bg-[#E66D00] text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        aria-label="Order on WhatsApp"
        title="Chat & Order on WhatsApp"
      >
        <MessageCircle className="w-5 h-5 fill-current" />
        <span className="text-xs font-semibold tracking-wider uppercase hidden sm:inline-block">
          Order on WhatsApp
        </span>
      </a>
    </div>
  );
};
