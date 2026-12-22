import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CtaBand } from '../components/CtaBand';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { IMAGES } from '../data/company';
import { SERVICE_CATEGORIES, SERVICES, type ServiceCategoryKey } from '../data/services';
import { Link } from '../utils/router';
import { useSeo } from '../utils/seo';

export const ServicesHubPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ServiceCategoryKey>('all');

  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services/' },
    ],
    []
  );

  useSeo({
    title: 'Industrial Composite Services India | USBG Composite',
    description:
      'Explore 22 composite engineering services grouped across Composite Piping, Corrosion Protection, Industrial Maintenance, and FRP Structural Products.',
    path: '/services/',
    image: IMAGES.compositePiping,
    breadcrumbs,
  });

  const visibleCategories =
    selectedCategory === 'all'
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((c) => c.key === selectedCategory);

  return (
    <main id="main-content">
      <section className="bg-[#0B2545] text-white usbg-section">
        <div className="usbg-container">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <div className="mt-6 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Composite Engineering &amp; Corrosion Protection Services
            </h1>
            <p className="mt-4 text-lg text-white/85 leading-relaxed">
              Four integrated service divisions delivering single-source piping, lining, maintenance, and FRP structural execution across live industrial plants and shutdown projects in India.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Filter Tabs */}
      <section className="bg-[#F5F7FA] border-b border-[#DFE5EE] sticky top-[68px] z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 min-w-max">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategory === 'all'
                  ? 'bg-[#0B2545] text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-[#0B2545]'
              }`}
            >
              All Divisions (22)
            </button>
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat.key
                    ? 'bg-[#0B2545] text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-[#0B2545]'
                }`}
              >
                {cat.code}. {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grouped Sections */}
      <div className="divide-y divide-slate-200">
        {visibleCategories.map((cat) => {
          const items = SERVICES.filter((s) => s.category === cat.key);
          return (
            <section
              key={cat.key}
              id={cat.key}
              className="usbg-section bg-white scroll-mt-32"
            >
              <div className="usbg-container">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
                  <div className="lg:col-span-7">
                    <p className="text-xs font-semibold text-[#C8102E] mb-1">
                      Division {cat.code} · {items.length} Services
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2545]">{cat.name}</h2>
                    <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
                      {cat.shortDescription}
                    </p>
                  </div>
                  <div className="lg:col-span-5 relative h-44 rounded-lg overflow-hidden border border-[#DFE5EE] bg-[#071A33]">
                    <ImageWithFallback
                      src={cat.image}
                      alt={cat.imageAlt}
                      width={640}
                      height={360}
                      className="w-full h-full object-cover"
                    />
                    <div aria-hidden="true" className="usbg-photo-overlay" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((svc) => (
                    <article
                      key={svc.slug}
                      className="usbg-card hover:border-[#0B2545] flex flex-col justify-between"
                    >
                      <div>
                        <h3 className="text-lg font-bold text-[#0B2545] leading-snug">
                          <Link to={`/services/${svc.slug}/`} className="hover:text-[#C8102E] transition-colors">
                            {svc.name}
                          </Link>
                        </h3>
                        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                          {svc.overview}
                        </p>
                      </div>
                      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                        <Link
                          to={`/services/${svc.slug}/`}
                          className="text-sm font-semibold text-[#C8102E] hover:underline inline-flex items-center gap-1"
                        >
                          <span>View details</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                        {!svc.hasDetailedProfile && (
                          <span className="text-xs text-slate-500">Enquiry scope</span>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <CtaBand />
    </main>
  );
};
