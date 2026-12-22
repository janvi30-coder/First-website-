import React from 'react';
import { FileText, MessageCircle, Phone } from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../data/company';
import { Link } from '../utils/router';

interface FloatingActionsProps {
  serviceContext?: string;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ serviceContext }) => {
  const whatsappUrl = buildWhatsAppUrl(serviceContext);

  return (
    /* Sticky mobile bottom bar: white background, top border #DFE5EE, three equal buttons (Call, WhatsApp, Quote) */
    <div
      role="region"
      aria-label="Quick contact actions"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#DFE5EE] grid grid-cols-3 text-xs font-semibold text-[#1D2733]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <a
        href={COMPANY.phonePrimaryHref}
        className="flex items-center justify-center gap-1.5 min-h-[52px] border-r border-[#DFE5EE] active:bg-[#F5F7FA]"
      >
        <Phone className="w-4 h-4 text-[#0B2545]" aria-hidden="true" />
        <span>Call</span>
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-1.5 min-h-[52px] border-r border-[#DFE5EE] active:bg-[#F5F7FA]"
      >
        <MessageCircle className="w-4 h-4 text-[#0B2545]" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <Link
        to="/request-quote/"
        className="flex items-center justify-center gap-1.5 min-h-[52px] text-[#C8102E] active:bg-[#F5F7FA]"
      >
        <FileText className="w-4 h-4 text-[#C8102E]" aria-hidden="true" />
        <span>Quote</span>
      </Link>
    </div>
  );
};
