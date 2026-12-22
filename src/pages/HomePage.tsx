import React, { useMemo } from 'react';
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck, Wrench } from 'lucide-react';
import { CtaBand } from '../components/CtaBand';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { COMPANY, IMAGES } from '../data/company';
import { INDUSTRIES } from '../data/industries';
import { LOCATIONS } from '../data/locations';
import { RESOURCES } from '../data/resources';
import { SERVICE_CATEGORIES, getServicesByCategory } from '../data/services';
import { Link } from '../utils/router';
import { buildLocalBusinessSchema, buildOrganizationSchema, useSeo } from '../utils/seo';

const EXECUTION_STEPS = [
  {
    number: '01',
    title: 'Site Walkdown & Scope Review',
    caption:
      'Review isometric drawings, chemical duty parameters, substrate conditions, and access constraints before finalizing method statements.',
  },
  {
    number: '02',
    title: 'Material & Prep Verification',
    caption:
      'Inspect incoming composite pipes, resins, sheets, or gratings alongside moisture, alignment, and safety permit readiness.',
  },
  {
    number: '03',
    title: 'Surface Prep & Fabrication',
    caption:
      'Execute blasting, concrete grinding, coving, or controlled spool prefabrication to keep on-site shutdown exposure tight.',
  },
  {
    number: '04',
    title: 'Jointing, Lining & Erection',
    caption:
      'Carry out disciplined butt fusion, lamination, lining application, or FRP structural assembly under daily supervisor oversight.',
  },
  {
    number: '05',
    title: 'Inspection & Clean Handover',
    caption:
      'Support continuity checks, hydrotesting, snag-list closure, and organized area handover with complete site transparency.',
  },
];

export const HomePage: React.FC = () => {
  const schemas = useMemo(() => [buildOrganizationSchema(), buildLocalBusinessSchema()], []);

  useSeo({
    title: 'USBG Composite Solutions | FRP Piping & Corrosion Protection',
    description:
      'USBG Composite Solutions delivers FRP/GRP piping, HDPE butt fusion, corrosion linings, and FRP structural installations across India from Mumbai.',
    path: '/',
    image: IMAGES.heroPiping,
    schemas,
  });

  return (
    <main id="main-content">
      {/* 1. Hero Section */}
      <section className="relative min-h-[76vh] md:min-h-[80vh] flex items-end bg-[#0B2545] overflow-hidden">
        <ImageWithFallback
          src={IMAGES.heroPiping}
          alt="Large-diameter industrial FRP and GRP composite pipelines on elevated steel pipe racks at dusk"
          width={1920}
          height={1080}
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="usbg-photo-overlay"
        />

        <div className="relative z-10 usbg-container w-full pt-20 pb-12 md:pb-16">
          <div className="max-w-3xl">
            <p className="usbg-label text-[#F5B700] mb-3 whitespace-nowrap">
              Bhiwandi, Mumbai
            </p>
            <h1 className="font-display font-extrabold text-white text-[clamp(2.5rem,5vw,4rem)] leading-[1.1] tracking-[-0.01em]">
              Engineered for Performance.
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-white/80 font-medium leading-snug max-w-2xl">
              Stronger. Lighter. Built to Last.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                to="/request-quote/"
                className="min-h-[48px] px-6 inline-flex items-center justify-center rounded-[6px] bg-[#C8102E] hover:bg-[#B80F2A] text-white font-semibold text-sm transition-colors whitespace-nowrap"
              >
                Request a Quote
              </Link>
              <Link
                to="/services/"
                className="min-h-[48px] px-6 inline-flex items-center justify-center gap-2 rounded-[6px] border border-white/45 bg-transparent hover:bg-white/10 text-white font-semibold text-sm transition-colors whitespace-nowrap"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Verified Trust Bar */}
      <section aria-label="Company highlights" className="bg-[#0B2545] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-wrap items-center justify-between gap-y-3 gap-x-6 text-sm tabular-nums">
            <span className="font-semibold text-white">Established {COMPANY.established}</span>
            <span aria-hidden="true" className="hidden sm:inline text-white/30">·</span>
            <span className="font-semibold text-white">20–30 Experts</span>
            <span aria-hidden="true" className="hidden sm:inline text-white/30">·</span>
            <span className="font-semibold text-white">PAN India Mobilization</span>
            <span aria-hidden="true" className="hidden sm:inline text-white/30">·</span>
            <span className="font-semibold text-white">
              <span className="text-[#F5B700]">14</span> Corporate Offices
            </span>
          </div>
        </div>
      </section>

      {/* 3. Values Strip & Company Introduction */}
      <section className="bg-white border-b border-slate-200">
        <div className="usbg-container usbg-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#C8102E] mb-2">
                {COMPANY.valuesStrip.join(' · ')}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0B2545] tracking-tight leading-tight">
                {COMPANY.tagline}
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4 text-base text-slate-600 leading-relaxed">
              <p>
                Headquartered in Bhiwandi, Mumbai (Maharashtra), <strong className="text-[#0B2545] font-semibold">{COMPANY.name}</strong> specializes in composite engineering solutions and industrial corrosion protection services. Founded by {COMPANY.founder} ({COMPANY.founderTitle}), our team of {COMPANY.teamStrength} supports chemical, petrochemical, fertilizer, power, desalination, mining, steel, and water-treatment plants across India.
              </p>
              <p>
                Industrial facilities lose valuable uptime every year to acid corrosion, rusted walkways, weeping tank nozzles, and aging concrete containment pits. By combining composite piping installation, multi-system protective linings, tank rehabilitation, and FRP structural access products designed to resist corrosion under one roof, we simplify coordination and deliver engineered systems designed for long service life.
              </p>
              <div className="pt-2">
                <Link
                  to="/about/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2545] hover:text-[#C8102E] transition-colors"
                >
                  <span>Read about our leadership, vision, and values</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="bg-[#0B2545] text-white">
          <div className="usbg-container usbg-section grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="usbg-label text-[#F5B700] mb-2">Our Vision</p>
              <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                {COMPANY.vision}
              </h3>
            </div>
            <div className="lg:col-span-7 lg:pl-8 lg:border-l lg:border-white/15">
              <p className="usbg-label text-[#F5B700] mb-3">Our Mission</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                {COMPANY.mission.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-white/90">
                    <CheckCircle2 className="w-4 h-4 text-white/80 shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Asymmetric Bento Services Hub (A-D) */}
      <section className="bg-[#F5F7FA] usbg-section">
        <div className="usbg-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0B2545] tracking-tight">
                Core Engineering &amp; Protection Divisions
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Explore 22 specialized industrial services grouped across four execution divisions—from greenfield pipeline laying to rapid shutdown lining repairs.
              </p>
            </div>
            <Link
              to="/services/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C8102E] hover:underline whitespace-nowrap shrink-0"
            >
              <span>View all services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {SERVICE_CATEGORIES.map((cat, index) => {
              const items = getServicesByCategory(cat.key);
              const isWide = index === 0 || index === 3;
              return (
                <article
                  key={cat.key}
                  className={`reveal-on-scroll usbg-card-media hover:-translate-y-1 ${
                    isWide ? 'lg:col-span-7' : 'lg:col-span-5'
                  }`}
                >
                  <div className="relative h-56 sm:h-64 overflow-hidden bg-[#071A33]">
                    <ImageWithFallback
                      src={cat.image}
                      alt={cat.imageAlt}
                      width={800}
                      height={533}
                      className="w-full h-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="usbg-photo-overlay"
                    />
                    <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                      <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">
                        {cat.code}. {cat.name}
                      </h3>
                      <span className="usbg-label text-[#F5B700] tabular-nums whitespace-nowrap">
                        {items.length} services
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                    <div>
                      <p className="text-sm text-slate-600 leading-relaxed mb-4">
                        {cat.shortDescription}
                      </p>
                      <ul className={`grid grid-cols-1 ${isWide ? 'sm:grid-cols-2' : ''} gap-x-4 gap-y-2`}>
                        {items.map((svc) => (
                          <li key={svc.slug}>
                            <Link
                              to={`/services/${svc.slug}/`}
                              className="text-sm font-medium text-[#0B2545] hover:text-[#C8102E] inline-flex items-center gap-1.5 transition-colors leading-snug"
                            >
                              <ArrowRight className="w-3.5 h-3.5 text-[#C8102E] shrink-0" aria-hidden="true" />
                              <span>{svc.shortName}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-4 border-t border-slate-100">
                      <Link
                        to={`/services/#${cat.key}`}
                        className="text-sm font-semibold text-[#0B2545] hover:text-[#C8102E] inline-flex items-center gap-1.5"
                      >
                        <span>Explore {cat.name}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us Split (items-stretch) */}
      <section className="bg-white usbg-section">
        <div className="usbg-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#C8102E] mb-2">Why Choose USBG</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0B2545] tracking-tight leading-tight">
                Accountable Execution in Live Plants and Shutdown Windows
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Industrial maintenance and capital projects depend on clear scope ownership, safety discipline, and predictable crew readiness. Our workflow removes multi-vendor handoff gaps between composite piping and protective lining trades.
              </p>

              <ul className="mt-6 space-y-3.5">
                {COMPANY.whyChooseUs.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-[#C8102E] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/quality-safety/"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#0B2545] text-[#0B2545] hover:bg-[#0B2545] hover:text-white text-sm font-semibold transition-colors"
                >
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Quality &amp; HSE Practices</span>
                </Link>
                <Link
                  to="/request-quote/"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#C8102E] hover:bg-[#B80F2A] text-white text-sm font-semibold transition-colors"
                >
                  <Wrench className="w-4 h-4" aria-hidden="true" />
                  <span>Schedule a Scope Review</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-72 sm:h-96 lg:h-full rounded-lg overflow-hidden border border-slate-200 bg-[#0B2545]">
                <ImageWithFallback
                  src={IMAGES.teamSafety}
                  alt="Industrial engineers in hard hats and high-visibility vests inspecting pipeline layout drawings"
                  width={900}
                  height={675}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Numbered Process Timeline (Swipe carousel on mobile, grid on desktop) */}
      <section className="bg-[#0B2545] text-white usbg-section">
        <div className="usbg-container">
          <div className="max-w-2xl mb-10">
            <p className="usbg-label text-[#F5B700] mb-2">Execution Framework</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Five Disciplined Steps from Walkdown to Handover
            </h2>
          </div>

          <div className="flex md:grid md:grid-cols-5 gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 md:pb-0">
            {EXECUTION_STEPS.map((item) => (
              <div
                key={item.number}
                className="min-w-[260px] md:min-w-0 snap-start border border-white/15 rounded-lg p-5 bg-white/5 flex flex-col"
              >
                <span className="font-condensed font-bold text-3xl text-[#F5B700] tabular-nums leading-none">
                  {item.number}
                </span>
                <h3 className="mt-4 text-lg font-bold text-white leading-snug">{item.title}</h3>
                <p className="mt-2.5 text-sm text-white/75 leading-relaxed">{item.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Verified Key Figures Band */}
      <section aria-label="Verified company facts" className="bg-[#F5F7FA] border-b border-[#DFE5EE]">
        <div className="usbg-container usbg-section">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center lg:text-left">
              <p className="font-display font-extrabold text-3xl sm:text-4xl text-[#0B2545] tabular-nums">
                {COMPANY.established}
              </p>
              <p className="mt-1 text-sm text-slate-600">Year Established</p>
            </div>
            <div className="text-center lg:text-left">
              <p className="font-display font-extrabold text-3xl sm:text-4xl text-[#0B2545] tabular-nums">
                20–30
              </p>
              <p className="mt-1 text-sm text-slate-600">Skilled Professionals</p>
            </div>
            <div className="text-center lg:text-left">
              <p className="font-display font-extrabold text-3xl sm:text-4xl text-[#0B2545] tabular-nums">
                14
              </p>
              <p className="mt-1 text-sm text-slate-600">Corporate Offices in India</p>
            </div>
            <div className="text-center lg:text-left">
              <p className="font-display font-extrabold text-3xl sm:text-4xl text-[#0B2545] tabular-nums">
                22
              </p>
              <p className="mt-1 text-sm text-slate-600">Specialized Industrial Services</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Industries Served */}
      <section className="bg-white usbg-section">
        <div className="usbg-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0B2545] tracking-tight">
                Industries We Serve Across India
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Composite engineering and corrosion-protection solutions adapted for aggressive chemicals, acids, slurries, coastal salt spray, and effluent containment.
              </p>
            </div>
            <Link
              to="/industries/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C8102E] hover:underline whitespace-nowrap"
            >
              <span>View all 16 industries</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-200">
            {INDUSTRIES.map((ind) => (
              <Link
                key={ind.slug}
                to={`/industries/${ind.slug}/`}
                className="group p-5 border-r border-b border-slate-200 bg-white hover:bg-[#F5F7FA] transition-colors flex items-center justify-between gap-3"
              >
                <span className="text-sm font-semibold text-[#0B2545] group-hover:text-[#C8102E] transition-colors">
                  {ind.shortName}
                </span>
                <ArrowRight
                  className="w-4 h-4 text-slate-400 group-hover:text-[#C8102E] group-hover:translate-x-0.5 transition-all shrink-0"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. PAN India Presence — 14 Corporate Offices */}
      <section className="bg-[#F5F7FA] usbg-section border-t border-[#DFE5EE]">
        <div className="usbg-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#C8102E] mb-2">PAN India Coverage</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0B2545] tracking-tight">
                14 Corporate Offices Supporting Rapid Mobilization
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Headquartered in Bhiwandi, Mumbai (Maharashtra), our corporate office network connects industrial corridors across West, North-West, Central, East, and South India for project coordination and shutdown mobilization.
              </p>
              <Link
                to="/locations/"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2545] hover:text-[#C8102E] transition-colors"
              >
                <span>View offices and head office map</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {LOCATIONS.map((loc) => (
                <Link
                  key={loc.slug}
                  to={`/locations/${loc.slug}/`}
                  className="flex items-center gap-2 px-3.5 py-3 rounded-md bg-white border border-slate-200 hover:border-[#0B2545] text-sm font-semibold text-[#0B2545] hover:text-[#C8102E] transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#C8102E] shrink-0" aria-hidden="true" />
                  <span className="truncate">{loc.city}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. Technical Resources Preview */}
      <section className="bg-white usbg-section border-t border-[#DFE5EE]">
        <div className="usbg-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0B2545] tracking-tight">
                Engineering Guides &amp; Resources
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Practical technical guidance on composite piping selection, HDPE butt fusion, tank linings, and shutdown planning.
              </p>
            </div>
            <Link
              to="/resources/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C8102E] hover:underline whitespace-nowrap"
            >
              <span>All 6 articles</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {RESOURCES.slice(0, 3).map((article) => (
              <article
                key={article.slug}
                className="usbg-card-media hover:-translate-y-0.5"
              >
                <Link to={`/resources/${article.slug}/`} className="relative block h-44 bg-[#071A33] overflow-hidden">
                  <ImageWithFallback
                    src={article.image}
                    alt={article.imageAlt}
                    width={640}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                  <div aria-hidden="true" className="usbg-photo-overlay" />
                </Link>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs text-[#5B6777]">
                    <span>{article.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{article.readTime}</span>
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-[#0B2545] leading-snug">
                    <Link to={`/resources/${article.slug}/`} className="hover:text-[#C8102E] transition-colors">
                      {article.shortTitle}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                    {article.excerpt}
                  </p>
                  <Link
                    to={`/resources/${article.slug}/`}
                    className="mt-4 text-sm font-semibold text-[#0B2545] hover:text-[#C8102E] inline-flex items-center gap-1"
                  >
                    <span>Read guide</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 11. CTA Band */}
      <CtaBand />
    </main>
  );
};
