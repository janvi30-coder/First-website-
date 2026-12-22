import React, { useMemo } from 'react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { QuoteForm } from '../components/QuoteForm';
import { COMPANY, IMAGES, buildWhatsAppUrl } from '../data/company';
import { buildLocalBusinessSchema, useSeo } from '../utils/seo';

export const ContactPage: React.FC = () => {
  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact/' },
    ],
    []
  );
  const schemas = useMemo(() => [buildLocalBusinessSchema()], []);

  useSeo({
    title: 'Contact USBG Composite Solutions | Bhiwandi, Mumbai',
    description:
      'Contact USBG Composite Solutions for FRP piping, HDPE butt fusion, and corrosion lining enquiries. Call +91 87921 03292 or email usbg.composite@zohomail.in.',
    path: '/contact/',
    image: IMAGES.heroPiping,
    breadcrumbs,
    schemas,
  });

  return (
    <main id="main-content">
      <section className="bg-[#0B2545] text-white usbg-section">
        <div className="usbg-container">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <div className="mt-6 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Contact USBG Composite Solutions
            </h1>
            <p className="mt-4 text-lg text-white/85 leading-relaxed">
              Speak directly with our Bhiwandi, Mumbai head office desk for site visits, tender submissions, or urgent shutdown mobilization across India.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white usbg-section">
        <div className="usbg-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="usbg-card space-y-5">
              <h2 className="text-xl font-bold text-[#0B2545]">Head Office Details</h2>
              <div className="flex items-start gap-3 text-sm text-[#1D2733]">
                <MapPin className="w-5 h-5 text-[#C8102E] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#0B2545]">{COMPANY.name}</p>
                  <p className="mt-1 leading-relaxed">{COMPANY.headOffice.full}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm text-[#1D2733] tabular-nums">
                <Phone className="w-5 h-5 text-[#C8102E] shrink-0" aria-hidden="true" />
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0B2545] hover:text-[#C8102E]"
                >
                  WhatsApp: {COMPANY.phonePrimary}
                </a>
              </div>

              <div className="flex items-start gap-3 text-sm text-[#1D2733]">
                <Mail className="w-5 h-5 text-[#C8102E] shrink-0 mt-0.5" aria-hidden="true" />
                <a href={COMPANY.emailHref} className="font-semibold text-[#0B2545] hover:text-[#C8102E] break-all">
                  {COMPANY.email}
                </a>
              </div>

              <div className="pt-3 border-t border-[#DFE5EE] text-xs text-[#5B6777] tabular-nums space-y-1">
                <p><strong>GSTIN:</strong> {COMPANY.gstin}</p>
                <p><strong>PAN:</strong> {COMPANY.pan}</p>
              </div>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-md bg-[#C8102E] hover:bg-[#B80F2A] text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="rounded-lg overflow-hidden border border-slate-200 h-72 bg-slate-200">
              <iframe
                title="USBG Composite Solutions Bhiwandi Head Office Map"
                src={COMPANY.headOffice.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="usbg-card">
              <h2 className="text-2xl font-bold text-[#0B2545] mb-2">Send an Enquiry</h2>
              <p className="text-sm text-[#5B6777] mb-6">
                Fill in your contact details and project location below. You may also attach PDF or DWG drawings up to 10MB.
              </p>
              <QuoteForm compact />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export const RequestQuotePage: React.FC = () => {
  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'Request a Quote', path: '/request-quote/' },
    ],
    []
  );

  useSeo({
    title: 'Request a Quote | USBG Composite Solutions India',
    description:
      'Submit drawings, BOQs, or shutdown details to request a competitive quote for FRP piping, HDPE butt fusion, linings, or FRP grating installations.',
    path: '/request-quote/',
    image: IMAGES.compositePiping,
    breadcrumbs,
  });

  return (
    <main id="main-content">
      <section className="bg-[#0B2545] text-white usbg-section">
        <div className="usbg-container">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <div className="mt-6 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Request a Project Quote
            </h1>
            <p className="mt-4 text-lg text-white/85 leading-relaxed">
              Provide your service requirement, site city, and optional PDF/DWG drawings. Our team responds with transparent scope clarifications and pricing.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FA] usbg-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="usbg-card">
            <QuoteForm />
          </div>
        </div>
      </section>
    </main>
  );
};
