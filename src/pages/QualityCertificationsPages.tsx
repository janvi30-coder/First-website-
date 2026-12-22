import React, { useMemo } from 'react';
import { AlertTriangle, CheckCircle2, ClipboardCheck, HardHat, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CtaBand } from '../components/CtaBand';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { IMAGES, STANDARDS_FOR_VERIFICATION } from '../data/company';
import { Link } from '../utils/router';
import { useSeo } from '../utils/seo';

export const QualitySafetyPage: React.FC = () => {
  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'Quality & Safety', path: '/quality-safety/' },
    ],
    []
  );

  useSeo({
    title: 'Quality & HSE Safety Practices | USBG Composite',
    description:
      'Disciplined PPE protocols, daily toolbox talks, surface preparation checks, confined-space controls, and site handover documentation at USBG Composite.',
    path: '/quality-safety/',
    image: IMAGES.teamSafety,
    breadcrumbs,
  });

  const pillars = [
    {
      icon: HardHat,
      title: 'PPE & Work-Permit Discipline',
      text: 'Task-specific personal protective equipment including safety helmets, eye shields, dust/vapor respirators, gloves, safety harnesses, and steel-toe footwear—always aligned with client permit-to-work systems.',
    },
    {
      icon: ShieldCheck,
      title: 'Daily Toolbox Talks & Risk Checks',
      text: 'Every shift opens with a focused crew briefing covering active hazards, adjacent hot work, overhead lifting exclusion zones, confined-space egress, and emergency muster procedures.',
    },
    {
      icon: ClipboardCheck,
      title: 'Testing & Inspection Readiness',
      text: 'Practical inspection hold points—including substrate moisture checks, joint alignment logs, visual bead inspection, spark/holiday testing support, and hydrotest witnessing—documented per client quality plans.',
    },
  ];

  return (
    <main id="main-content">
      <section className="bg-[#0B2545] text-white usbg-section">
        <div className="usbg-container">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <div className="mt-6 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Quality &amp; Safety (HSE)
            </h1>
            <p className="mt-4 text-lg text-white/85 leading-relaxed">
              Safety first, quality at every joint, and disciplined site documentation—guiding our execution across live plants and turnaround shutdowns with a strong focus on incident prevention.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white usbg-section">
        <div className="usbg-container grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map(({ icon: Icon, title, text }) => (
            <div key={title} className="usbg-card">
              <Icon className="w-7 h-7 text-[#C8102E] mb-4" aria-hidden="true" />
              <h2 className="text-xl font-bold text-[#0B2545]">{title}</h2>
              <p className="mt-3 text-sm text-[#5B6777] leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#F5F7FA] usbg-section border-y border-[#DFE5EE]">
        <div className="usbg-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2545]">
              Our Commitment Toward Safe, Clean Project Execution
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Composite piping and corrosion-lining work often involves confined vessels, grinding dust, elevated pipe racks, hot fusion tools, and flammable resin primers. Our field supervisors enforce structured controls to protect plant personnel, our workforce, and surrounding environments.
            </p>
            <ul className="space-y-3 text-sm sm:text-base text-slate-700">
              {[
                'Confined-space gas clearance, forced ventilation, and standby attendants prior to tank entry',
                'Careful segregation and authorized disposal of resin drums, spent solvents, and fiberglass trimmings',
                'Clean staging of equipment with clear walkways and fire-safety readiness',
                'Clear site documentation covering material receipt checks, joint logs, and handover punch-lists',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#C8102E] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link
                to="/certifications/"
                className="text-sm font-semibold text-[#0B2545] hover:text-[#C8102E] underline"
              >
                Review referenced standards &amp; verification note →
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="h-72 lg:h-full rounded-lg overflow-hidden border border-slate-200 bg-[#0B2545]">
              <ImageWithFallback
                src={IMAGES.teamSafety}
                alt="Engineers inspecting pipeline safety checklists wearing white hard hats and high-vis vests"
                width={900}
                height={675}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
};

export const CertificationsPage: React.FC = () => {
  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'Certifications & Standards', path: '/certifications/' },
    ],
    []
  );

  useSeo({
    title: 'Certifications & Referenced Standards | USBG Composite',
    description:
      'Transparent compliance status of brochure-referenced quality and piping standards (ISO 9001:2015, ASTM, AWWA) pending verification prior to launch.',
    path: '/certifications/',
    image: IMAGES.teamSafety,
    breadcrumbs,
  });

  return (
    <main id="main-content">
      <section className="bg-[#0B2545] text-white usbg-section">
        <div className="usbg-container">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <div className="mt-6 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Certifications &amp; Standards
            </h1>
            <p className="mt-4 text-lg text-white/85 leading-relaxed">
              Status summary of quality management and engineering standards referenced in company brochure material.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white usbg-section">
        <div className="max-w-5xl mx-auto px-4 lg:px-8 space-y-8">
          {/* Explicit visible verification disclaimer required by compliance brief */}
          <div className="usbg-card border-l-4 border-l-[#C8102E] flex items-start gap-3 text-sm text-[#1D2733]">
            <AlertTriangle className="w-5 h-5 text-[#C8102E] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold text-[#0B2545]">Pre-Launch Verification Notice</p>
              <p className="mt-1 leading-relaxed">
                All certifications and engineering standards listed below are drawn from brochure references and remain <strong>subject to verification</strong> by USBG Composite Solutions prior to public launch. Active certificate copies, registration numbers, and applicable scopes should be confirmed before citing them on tenders or contracts.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {STANDARDS_FOR_VERIFICATION.map((std) => (
              <div key={std.code} className="usbg-card">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-lg font-bold text-[#0B2545] tabular-nums">{std.code}</h2>
                  <span className="usbg-tbc-tag shrink-0">{std.status}</span>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-[#1D2733]">{std.title}</p>
                <p className="mt-2 text-sm text-[#5B6777] leading-relaxed">{std.scope}</p>
              </div>
            ))}
          </div>

          <div className="usbg-card text-sm text-[#5B6777] leading-relaxed">
            <p className="font-semibold text-[#0B2545] mb-1">Performance Statements Note</p>
            <p>
              Phrases relating to service life, leak tightness, and workplace safety represent engineering design targets or site operational goals rather than unconditional guarantees, and depend on operating fluid chemistry, temperature, substrate preparation, and maintenance discipline.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
};
