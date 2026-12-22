import React, { useMemo } from 'react';
import { CheckCircle2, MapPin } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CtaBand } from '../components/CtaBand';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { COMPANY, IMAGES } from '../data/company';
import { LOCATIONS } from '../data/locations';
import { Link } from '../utils/router';
import { buildOrganizationSchema, useSeo } from '../utils/seo';

export const AboutPage: React.FC = () => {
  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about/' },
    ],
    []
  );
  const schemas = useMemo(() => [buildOrganizationSchema()], []);

  useSeo({
    title: 'About USBG Composite Solutions | Mumbai, India',
    description:
      'Learn about USBG Composite Solutions, Founder & Director: [To be confirmed]. Established in 2026 in Bhiwandi, Mumbai with 20–30 professionals and 14 offices.',
    path: '/about/',
    image: IMAGES.teamSafety,
    breadcrumbs,
    schemas,
  });

  return (
    <main id="main-content">
      {/* Page Hero */}
      <section className="bg-[#0B2545] text-white usbg-section">
        <div className="usbg-container">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <div className="mt-6 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              About USBG Composite Solutions
            </h1>
            <p className="mt-4 text-lg text-white/85 leading-relaxed">
              {COMPANY.natureOfBusiness}. Delivering excellence in every project from our headquarters in Bhiwandi, Mumbai across industrial corridors throughout India.
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview & Founder */}
      <section className="bg-white usbg-section">
        <div className="usbg-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 space-y-5 text-base text-slate-600 leading-relaxed">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2545]">
              Our Story &amp; Leadership
            </h2>
            <p>
              Established in <strong className="text-[#0B2545]">{COMPANY.established}</strong> under the leadership of <strong className="text-[#0B2545]">{COMPANY.founder}</strong> ({COMPANY.founderTitle}), USBG Composite Solutions was formed to deliver dependable, single-source composite piping and corrosion protection services for Indian process industries.
            </p>
            <p>
              With a focused workforce of <strong className="text-[#0B2545]">{COMPANY.teamStrength}</strong>, we mobilize skilled technicians, applicators, and site supervisors for both live-plant installations and scheduled shutdown maintenance. Every engagement emphasizes transparent communication, disciplined safety compliance, and flexible workforce deployment matched to project needs.
            </p>

            <div className="mt-6 pt-6 border-t border-slate-200 grid grid-cols-2 gap-6 tabular-nums">
              <div>
                <p className="text-xs font-semibold text-slate-500">Founder &amp; Director</p>
                <p className="mt-1 text-base font-bold text-[#0B2545]">{COMPANY.founder}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">Established</p>
                <p className="mt-1 text-base font-bold text-[#0B2545]">{COMPANY.established}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">Team Strength</p>
                <p className="mt-1 text-base font-bold text-[#0B2545]">{COMPANY.teamStrength}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">Headquarters</p>
                <p className="mt-1 text-base font-bold text-[#0B2545]">Bhiwandi, Mumbai</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-72 sm:h-96 lg:h-full rounded-lg overflow-hidden border border-slate-200 bg-[#0B2545]">
              <ImageWithFallback
                src={IMAGES.teamSafety}
                alt="USBG engineering supervision team reviewing industrial piping blueprints"
                width={900}
                height={675}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#F5F7FA] usbg-section border-y border-[#DFE5EE]">
        <div className="usbg-container grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 usbg-card">
            <p className="text-xs font-semibold text-[#C8102E] mb-2">Vision</p>
            <h2 className="text-2xl font-bold text-[#0B2545] mb-4">Where We Are Headed</h2>
            <p className="text-base text-[#5B6777] leading-relaxed">{COMPANY.vision}</p>
          </div>
          <div className="lg:col-span-7 usbg-card">
            <p className="text-xs font-semibold text-[#C8102E] mb-2">Mission</p>
            <h2 className="text-2xl font-bold text-[#0B2545] mb-4">How We Deliver Every Day</h2>
            <ul className="space-y-3">
              {COMPANY.mission.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-[#C8102E] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white usbg-section">
        <div className="usbg-container">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#C8102E] mb-2">Core Values</p>
            <h2 className="text-3xl font-bold text-[#0B2545] tracking-tight">
              Seven Principles Guiding Our Field Teams
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPANY.values.map((val, idx) => (
              <div key={val.title} className="usbg-card">
                <p className="text-xs font-semibold text-[#C8102E] tabular-nums mb-2">
                  0{idx + 1}
                </p>
                <h3 className="text-lg font-bold text-[#0B2545]">{val.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Offices */}
      <section className="bg-[#F5F7FA] usbg-section border-t border-[#DFE5EE]">
        <div className="usbg-container">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2545]">
              Corporate Offices &amp; PAN India Coverage
            </h2>
            <p className="mt-2 text-base text-slate-600">
              {COMPANY.coverage}. Headquartered at {COMPANY.headOffice.full}.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {LOCATIONS.map((loc) => (
              <Link
                key={loc.slug}
                to={`/locations/${loc.slug}/`}
                className="flex items-center gap-2 px-3.5 py-3 rounded-md bg-white border border-slate-200 hover:border-[#0B2545] text-sm font-semibold text-[#0B2545] hover:text-[#C8102E] transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#C8102E] shrink-0" aria-hidden="true" />
                <span>{loc.city}</span>
              </Link>
            ))}
          </div>
          <div className="mt-8 usbg-card text-sm text-[#5B6777] tabular-nums">
            <p>
              <strong className="text-[#0B2545]">Registration Details:</strong> GSTIN {COMPANY.gstin} · PAN {COMPANY.pan} · Email: <a href={COMPANY.emailHref} className="text-[#0B2545] font-semibold underline">{COMPANY.email}</a>
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
};
