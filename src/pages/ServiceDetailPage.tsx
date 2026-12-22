import React, { useMemo } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CtaBand } from '../components/CtaBand';
import { FaqAccordion } from '../components/FaqAccordion';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { COMPANY, SITE_URL, buildWhatsAppUrl } from '../data/company';
import { getServiceBySlug, type ServiceItem } from '../data/services';
import { Link } from '../utils/router';
import { useSeo } from '../utils/seo';

interface ServiceDetailPageProps {
  service: ServiceItem;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ service }) => {
  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services/' },
      { name: service.shortName, path: `/services/${service.slug}/` },
    ],
    [service]
  );

  const schemas = useMemo(() => {
    const blocks: Record<string, unknown>[] = [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: service.name,
        serviceType: service.categoryLabel,
        description: service.overview,
        url: `${SITE_URL}/services/${service.slug}/`,
        areaServed: 'India',
        provider: {
          '@type': 'Organization',
          name: COMPANY.name,
          url: `${SITE_URL}/`,
          telephone: COMPANY.phonePrimary,
        },
      },
    ];

    if (service.faqs && service.faqs.length > 0) {
      blocks.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: service.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      });
    }

    return blocks;
  }, [service]);

  useSeo({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}/`,
    image: service.image,
    breadcrumbs,
    schemas,
  });

  const relatedServices = service.relatedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is ServiceItem => Boolean(item));

  return (
    <main id="main-content">
      {/* Hero */}
      <section className="relative bg-[#0B2545] text-white overflow-hidden">
        <div className="usbg-container usbg-section">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="usbg-label text-[#F5B700] mb-2">
                {service.categoryCode}. {service.categoryLabel}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {service.name}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
                {service.overview}
              </p>
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/request-quote/"
                  className="min-h-[48px] px-7 py-3 inline-flex items-center justify-center rounded-md bg-[#C8102E] hover:bg-[#B80F2A] text-white font-semibold text-sm transition-colors"
                >
                  Request a Quote
                </Link>
                <a
                  href={buildWhatsAppUrl(service.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-6 py-3 inline-flex items-center justify-center rounded-md border border-white/35 hover:bg-white/10 text-white font-semibold text-sm transition-colors"
                >
                  WhatsApp Enquiry
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative h-64 sm:h-80 rounded-lg overflow-hidden border border-white/15 bg-[#071A33]">
                <ImageWithFallback
                  src={service.image}
                  alt={service.imageAlt}
                  width={800}
                  height={600}
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />
                <div aria-hidden="true" className="usbg-photo-overlay" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="bg-white usbg-section">
        <div className="usbg-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2545]">Service Overview</h2>
            {service.description.map((para, idx) => (
              <p key={idx} className="text-base text-[#5B6777] leading-relaxed">
                {para}
              </p>
            ))}

            {!service.hasDetailedProfile && (
              <div className="mt-6 usbg-card space-y-3">
                <h3 className="text-lg font-bold text-[#0B2545]">Enquiry-Based Scope</h3>
                <p className="text-sm text-[#5B6777] leading-relaxed">
                  Technical parameters, materials, and execution procedures for {service.name} are finalized directly against client drawings, operating conditions, and site requirements. Our teams execute projects in live plants and shutdown conditions across India.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    to="/request-quote/"
                    className="inline-flex items-center px-5 py-2.5 rounded-md bg-[#C8102E] text-white text-sm font-semibold hover:bg-[#B80F2A]"
                  >
                    Share Project Drawings
                  </Link>
                  <a
                    href={buildWhatsAppUrl(service.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-5 py-2.5 rounded-md border border-[#0B2545] text-[#0B2545] text-sm font-semibold tabular-nums"
                  >
                    WhatsApp {COMPANY.phonePrimary}
                  </a>
                </div>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="usbg-card">
              <h3 className="text-base font-bold text-[#0B2545] mb-3">Quick Enquiry</h3>
              <p className="text-sm text-[#5B6777] leading-relaxed mb-4">
                Single-source mobilization from Bhiwandi, Mumbai and 14 corporate offices across India.
              </p>
              <div className="space-y-2 text-sm tabular-nums text-[#1D2733]">
                <p>
                  <span className="font-semibold text-[#0B2545]">WhatsApp:</span>{' '}
                  <a
                    href={buildWhatsAppUrl(service.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#C8102E]"
                  >
                    {COMPANY.phonePrimary}
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-[#0B2545]">Email:</span>{' '}
                  <a href={COMPANY.emailHref} className="hover:text-[#C8102E] break-all">
                    {COMPANY.email}
                  </a>
                </p>
              </div>
              <Link
                to="/request-quote/"
                className="mt-5 w-full min-h-[44px] inline-flex items-center justify-center rounded-md bg-[#0B2545] hover:bg-[#071A33] text-white text-sm font-semibold transition-colors"
              >
                Request Quote for This Service
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Detailed Sections (Only rendered for brochure-profiled services) */}
      {service.hasDetailedProfile && (
        <>
          {/* Scope & Features */}
          <section className="bg-[#F5F7FA] usbg-section border-y border-[#DFE5EE]">
            <div className="usbg-container grid grid-cols-1 lg:grid-cols-2 gap-8">
              {service.scopeOfWork && (
                <div className="usbg-card">
                  <h2 className="text-2xl font-bold text-[#0B2545] mb-5">Scope of Work</h2>
                  <ul className="space-y-3">
                    {service.scopeOfWork.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#1D2733]">
                        <CheckCircle2 className="w-4 h-4 text-[#C8102E] shrink-0 mt-1" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {service.keyFeatures && (
                <div className="usbg-card">
                  <h2 className="text-2xl font-bold text-[#0B2545] mb-5">Key Features</h2>
                  <ul className="space-y-3">
                    {service.keyFeatures.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                        <ShieldCheck className="w-4 h-4 text-[#0B2545] shrink-0 mt-1" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>

          {/* Installation / Process Steps (swipe carousel on mobile, grid on desktop) */}
          {service.processSteps && (
            <section className="bg-[#0B2545] text-white usbg-section">
              <div className="usbg-container">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8">
                  Installation &amp; Execution Process
                </h2>
                <div className="flex md:grid md:grid-cols-5 gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 md:pb-0">
                  {service.processSteps.map((ps) => (
                    <div
                      key={ps.step}
                      className="min-w-[250px] md:min-w-0 snap-start border border-white/15 rounded-lg p-5 bg-white/5"
                    >
                      <span className="font-condensed font-bold text-2xl text-[#F5B700] tabular-nums">
                        {ps.step}
                      </span>
                      <h3 className="mt-3 text-base font-bold text-white leading-snug">{ps.title}</h3>
                      <p className="mt-2 text-sm text-white/75 leading-relaxed">{ps.caption}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* QA, Safety & Applications */}
          <section className="bg-white usbg-section">
            <div className="usbg-container grid grid-cols-1 lg:grid-cols-3 gap-6">
              {service.qualityAssurance && (
                <div className="usbg-card">
                  <h2 className="text-xl font-bold text-[#0B2545] mb-4">Quality Assurance</h2>
                  <ul className="space-y-2.5 text-sm text-[#5B6777] leading-relaxed">
                    {service.qualityAssurance.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-[#C8102E] font-bold">·</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {service.safetyEnvironment && (
                <div className="usbg-card">
                  <h2 className="text-xl font-bold text-[#0B2545] mb-4">Safety &amp; Environment</h2>
                  <ul className="space-y-2.5 text-sm text-[#5B6777] leading-relaxed">
                    {service.safetyEnvironment.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-[#C8102E] font-bold">·</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {service.applications && (
                <div className="usbg-card">
                  <h2 className="text-xl font-bold text-[#0B2545] mb-4">Applications &amp; Industries</h2>
                  <ul className="space-y-2.5 text-sm text-[#1D2733] leading-relaxed">
                    {service.applications.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-[#0B2545] font-bold">·</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>

          {/* FAQs */}
          {service.faqs && service.faqs.length > 0 && (
            <section className="bg-[#F5F7FA] usbg-section border-t border-[#DFE5EE]">
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2545] mb-6">
                  Frequently Asked Questions
                </h2>
                <FaqAccordion items={service.faqs} />
              </div>
            </section>
          )}
        </>
      )}

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="bg-white usbg-section border-t border-[#DFE5EE]">
          <div className="usbg-container">
            <h2 className="text-2xl font-bold text-[#0B2545] mb-6">Related Services</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/services/${rel.slug}/`}
                  className="usbg-card hover:border-[#0B2545] flex flex-col justify-between gap-4"
                >
                  <div>
                    <p className="text-xs text-slate-500">
                      {rel.categoryCode}. {rel.categoryLabel}
                    </p>
                    <h3 className="mt-1.5 text-base font-bold text-[#0B2545] leading-snug">
                      {rel.shortName}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#C8102E]">
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand
        heading={`Need ${service.shortName}?`}
        subheading="Share drawings, operating media, or plant location for a clear technical review and quote."
        serviceContext={service.name}
      />
    </main>
  );
};
