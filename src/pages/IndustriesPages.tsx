import React, { useMemo } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CtaBand } from '../components/CtaBand';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { IMAGES } from '../data/company';
import { INDUSTRIES, type IndustryItem } from '../data/industries';
import { getServiceBySlug, type ServiceItem } from '../data/services';
import { Link } from '../utils/router';
import { useSeo } from '../utils/seo';

export const IndustriesHubPage: React.FC = () => {
  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'Industries', path: '/industries/' },
    ],
    []
  );

  useSeo({
    title: 'Industries Served | USBG Composite Solutions India',
    description:
      'Composite piping, corrosion protection linings, and FRP structural solutions across 16 industrial sectors including chemical, power, oil & gas, and ETP/STP.',
    path: '/industries/',
    image: IMAGES.heroPiping,
    breadcrumbs,
  });

  return (
    <main id="main-content">
      <section className="bg-[#0B2545] text-white usbg-section">
        <div className="usbg-container">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <div className="mt-6 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Industries We Serve
            </h1>
            <p className="mt-4 text-lg text-white/85 leading-relaxed">
              Practical composite piping, protective linings, and FRP structural systems built for corrosive process media, aggressive effluents, and coastal industrial sites across India.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white usbg-section">
        <div className="usbg-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {INDUSTRIES.map((ind) => (
            <article
              key={ind.slug}
              className="usbg-card-media hover:border-[#0B2545]"
            >
              <Link to={`/industries/${ind.slug}/`} className="relative block h-40 bg-[#071A33] overflow-hidden">
                <ImageWithFallback
                  src={ind.image}
                  alt={ind.imageAlt}
                  width={480}
                  height={320}
                  className="w-full h-full object-cover"
                />
                <div aria-hidden="true" className="usbg-photo-overlay" />
              </Link>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-lg font-bold text-[#0B2545] leading-snug">
                    <Link to={`/industries/${ind.slug}/`} className="hover:text-[#C8102E] transition-colors">
                      {ind.name}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {ind.overview}
                  </p>
                </div>
                <Link
                  to={`/industries/${ind.slug}/`}
                  className="mt-4 text-sm font-semibold text-[#C8102E] hover:underline inline-flex items-center gap-1"
                >
                  <span>View sector solutions</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand />
    </main>
  );
};

export const IndustryDetailPage: React.FC<{ industry: IndustryItem }> = ({ industry }) => {
  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'Industries', path: '/industries/' },
      { name: industry.shortName, path: `/industries/${industry.slug}/` },
    ],
    [industry]
  );

  useSeo({
    title: industry.seoTitle,
    description: industry.seoDescription,
    path: `/industries/${industry.slug}/`,
    image: industry.image,
    breadcrumbs,
  });

  const relatedServices = industry.relatedServiceSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is ServiceItem => Boolean(s));

  return (
    <main id="main-content">
      <section className="bg-[#0B2545] text-white usbg-section">
        <div className="usbg-container">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="usbg-label text-[#F5B700] mb-2">Sector Solutions</p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                {industry.name}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-white/85 leading-relaxed">
                {industry.overview}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative h-64 rounded-lg overflow-hidden border border-white/15 bg-[#071A33]">
                <ImageWithFallback
                  src={industry.image}
                  alt={industry.imageAlt}
                  width={800}
                  height={533}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
                <div aria-hidden="true" className="usbg-photo-overlay" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white usbg-section">
        <div className="usbg-container grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="usbg-card">
            <h2 className="text-2xl font-bold text-[#0B2545] mb-4">Common Plant Challenges</h2>
            <ul className="space-y-3">
              {industry.challenges.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-sm sm:text-base text-[#1D2733]">
                  <span className="text-[#C8102E] font-bold">·</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="usbg-card">
            <h2 className="text-2xl font-bold text-[#0B2545] mb-4">Recommended USBG Solutions</h2>
            <ul className="space-y-3">
              {industry.solutions.map((s) => (
                <li key={s} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-[#C8102E] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {relatedServices.length > 0 && (
        <section className="bg-[#F5F7FA] usbg-section border-t border-[#DFE5EE]">
          <div className="usbg-container">
            <h2 className="text-2xl font-bold text-[#0B2545] mb-6">
              Relevant Composite Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedServices.map((svc) => (
                <Link
                  key={svc.slug}
                  to={`/services/${svc.slug}/`}
                  className="usbg-card hover:border-[#0B2545] flex flex-col justify-between gap-4"
                >
                  <div>
                    <p className="text-xs text-slate-500">{svc.categoryLabel}</p>
                    <h3 className="mt-1.5 text-base font-bold text-[#0B2545]">{svc.shortName}</h3>
                  </div>
                  <span className="text-xs font-semibold text-[#C8102E] inline-flex items-center gap-1">
                    <span>Explore service</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand
        heading={`Supporting ${industry.shortName} Facilities Across India`}
        subheading="Send drawings or maintenance scope details for a prompt review by our engineering team."
      />
    </main>
  );
};
