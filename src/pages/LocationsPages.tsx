import React, { useMemo } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CtaBand } from '../components/CtaBand';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { COMPANY, IMAGES, buildWhatsAppUrl } from '../data/company';
import { LOCATIONS, type CityLocation } from '../data/locations';
import { getServiceBySlug, type ServiceItem } from '../data/services';
import { Link } from '../utils/router';
import { useSeo } from '../utils/seo';

export const LocationsHubPage: React.FC = () => {
  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'Locations', path: '/locations/' },
    ],
    []
  );

  useSeo({
    title: '14 Corporate Offices Across India | USBG Composite',
    description:
      'USBG Composite Solutions head office in Bhiwandi, Mumbai plus 14 corporate office cities across West, North-West, Central, East, and South India.',
    path: '/locations/',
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
              Corporate Offices &amp; PAN India Presence
            </h1>
            <p className="mt-4 text-lg text-white/85 leading-relaxed">
              Headquartered in Bhiwandi, Mumbai (Maharashtra) with corporate office presence in 14 key industrial cities for responsive site visits and fast shutdown mobilization.
            </p>
          </div>
        </div>
      </section>

      {/* Head Office + Google Map */}
      <section className="bg-[#F5F7FA] usbg-section border-b border-[#DFE5EE]">
        <div className="usbg-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 usbg-card flex flex-col justify-between">
            <div className="space-y-4">
              <p className="text-xs font-semibold text-[#C8102E]">Head Office</p>
              <h2 className="text-2xl font-bold text-[#0B2545]">Bhiwandi, Mumbai (Maharashtra)</h2>
              <p className="text-sm text-[#5B6777] leading-relaxed">{COMPANY.headOffice.full}</p>
              <div className="pt-2 space-y-2 text-sm text-[#1D2733] tabular-nums">
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#C8102E] shrink-0" aria-hidden="true" />
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#C8102E] font-medium"
                  >
                    WhatsApp: {COMPANY.phonePrimary}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#C8102E] shrink-0" aria-hidden="true" />
                  <a href={COMPANY.emailHref} className="hover:text-[#C8102E] break-all">
                    {COMPANY.email}
                  </a>
                </p>
              </div>
            </div>
            <Link
              to="/locations/mumbai/"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2545] hover:text-[#C8102E]"
            >
              <span>View Mumbai location page</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="lg:col-span-7 rounded-lg overflow-hidden border border-slate-200 bg-slate-200 min-h-[300px]">
            <iframe
              title="USBG Composite Solutions Head Office Location Map - Bhiwandi, Mumbai"
              src={COMPANY.headOffice.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[300px] border-0"
            />
          </div>
        </div>
      </section>

      {/* All 14 Corporate Office Cards */}
      <section className="bg-white usbg-section">
        <div className="usbg-container">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2545] mb-8">
            All 14 Corporate Offices
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LOCATIONS.map((loc) => (
              <article
                key={loc.slug}
                className="usbg-card hover:border-[#0B2545] flex flex-col justify-between gap-4"
              >
                <div>
                  <p className="text-xs text-slate-500">{loc.regionTag}</p>
                  <h3 className="mt-1 text-xl font-bold text-[#0B2545] flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#C8102E] shrink-0" aria-hidden="true" />
                    <span>{loc.city}</span>
                  </h3>
                  <p className="mt-2 text-xs text-slate-500 leading-relaxed">{loc.address}</p>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {loc.intro}
                  </p>
                </div>
                <Link
                  to={`/locations/${loc.slug}/`}
                  className="text-sm font-semibold text-[#C8102E] hover:underline inline-flex items-center gap-1"
                >
                  <span>Explore {loc.city} services</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
};

export const LocationDetailPage: React.FC<{ location: CityLocation }> = ({ location }) => {
  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'Locations', path: '/locations/' },
      { name: location.city, path: `/locations/${location.slug}/` },
    ],
    [location]
  );

  useSeo({
    title: location.seoTitle,
    description: location.seoDescription,
    path: `/locations/${location.slug}/`,
    image: location.image,
    breadcrumbs,
  });

  const featuredServices = location.featuredServiceSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is ServiceItem => Boolean(s));

  return (
    <main id="main-content">
      <section className="bg-[#0B2545] text-white usbg-section">
        <div className="usbg-container">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="usbg-label text-[#F5B700] mb-2">
                {location.officeLabel} · {location.state}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                {location.heroHeading}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-white/85 leading-relaxed">
                {location.intro}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative h-64 rounded-lg overflow-hidden border border-white/15 bg-[#071A33]">
                <ImageWithFallback
                  src={location.image}
                  alt={`Composite engineering and corrosion protection services in ${location.city}`}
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
        <div className="usbg-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2545]">
              Industrial Execution Across {location.city}
            </h2>
            {location.localBody.map((para, idx) => (
              <p key={idx} className="text-base text-slate-600 leading-relaxed">
                {para}
              </p>
            ))}

            <div className="pt-4">
              <h3 className="text-xl font-bold text-[#0B2545] mb-3">Key Sectors Supported</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {location.industrialFocus.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#C8102E] shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="usbg-card text-sm text-[#1D2733]">
              <strong className="text-[#0B2545]">Nearby Industrial Corridors Covered:</strong>{' '}
              {location.nearbyCorridors}
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="usbg-card space-y-4">
              <h3 className="text-base font-bold text-[#0B2545]">{location.city} Office Details</h3>
              <p className="text-sm text-[#5B6777] leading-relaxed">{location.address}</p>
              <div className="space-y-2 text-sm tabular-nums text-[#1D2733] pt-2 border-t border-[#DFE5EE]">
                <p>
                  <strong className="text-[#0B2545]">WhatsApp:</strong>{' '}
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#C8102E]"
                  >
                    {COMPANY.phonePrimary}
                  </a>
                </p>
                <p>
                  <strong className="text-[#0B2545]">Email:</strong>{' '}
                  <a href={COMPANY.emailHref} className="hover:text-[#C8102E] break-all">
                    {COMPANY.email}
                  </a>
                </p>
              </div>
              <p className="text-xs text-[#5B6777] pt-2 border-t border-[#DFE5EE]">
                Registered Head Office: {COMPANY.headOffice.full}
              </p>
              <Link
                to="/request-quote/"
                className="w-full min-h-[44px] inline-flex items-center justify-center rounded-md bg-[#C8102E] hover:bg-[#B80F2A] text-white text-sm font-semibold transition-colors"
              >
                Request Quote in {location.city}
              </Link>
            </div>

            {location.isHeadOffice && (
              <div className="rounded-lg overflow-hidden border border-slate-200 h-60 bg-slate-200">
                <iframe
                  title="Head Office Map Bhiwandi Mumbai"
                  src={COMPANY.headOffice.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
            )}
          </aside>
        </div>
      </section>

      {featuredServices.length > 0 && (
        <section className="bg-[#F5F7FA] usbg-section border-t border-[#DFE5EE]">
          <div className="usbg-container">
            <h2 className="text-2xl font-bold text-[#0B2545] mb-6">
              Frequently Requested Services in {location.city}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {featuredServices.map((svc) => (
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
                    <span>View service</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand
        heading={`Start a Project in ${location.city}`}
        subheading={`Connect with our engineering team to schedule a walkdown or request pricing across ${location.state}.`}
      />
    </main>
  );
};
