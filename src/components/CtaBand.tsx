import React from 'react';
import { Phone } from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../data/company';
import { Link } from '../utils/router';

interface CtaBandProps {
  heading?: string;
  subheading?: string;
  serviceContext?: string;
}

export const CtaBand: React.FC<CtaBandProps> = ({
  heading = 'Planning a Composite Piping or Lining Project?',
  subheading = 'Share your drawings, site location, or shutdown timeline for a transparent technical scope review and quotation.',
  serviceContext,
}) => {
  return (
    <section className="bg-[#0B2545] text-white border-t border-white/10">
      <div className="usbg-container usbg-section flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
            {heading}
          </h2>
          <p className="mt-3 text-base text-white/80 leading-relaxed">{subheading}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <Link
            to="/request-quote/"
            className="min-h-[48px] px-7 py-3 inline-flex items-center justify-center rounded-md bg-[#C8102E] hover:bg-[#B80F2A] text-white font-semibold text-sm transition-colors whitespace-nowrap"
          >
            Request a Quote
          </Link>
          <a
            href={buildWhatsAppUrl(serviceContext)}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] px-6 py-3 inline-flex items-center justify-center gap-2 rounded-md border border-white/30 hover:bg-white/10 text-white font-semibold text-sm transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-white/85" aria-hidden="true" />
            <span>WhatsApp Desk</span>
          </a>
        </div>
      </div>
    </section>
  );
};
