import React, { useMemo } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { COMPANY } from '../data/company';
import { Link } from '../utils/router';
import { useSeo } from '../utils/seo';

export const PrivacyPolicyPage: React.FC = () => {
  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy/' },
    ],
    []
  );

  useSeo({
    title: 'Privacy Policy (DPDP Act 2023) | USBG Composite',
    description:
      'Privacy Policy for USBG Composite Solutions aligned with India’s Digital Personal Data Protection Act, 2023.',
    path: '/privacy-policy/',
    breadcrumbs,
  });

  return (
    <main id="main-content">
      <section className="bg-[#0B2545] text-white usbg-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <h1 className="mt-6 text-3xl sm:text-4xl font-extrabold text-white">Privacy Policy</h1>
          <p className="mt-2 text-sm text-white/75">
            Aligned with the Digital Personal Data Protection Act, 2023 (India)
          </p>
        </div>
      </section>

      <section className="bg-white usbg-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-base text-slate-600 leading-relaxed">
          <p>
            <strong className="text-[#0B2545]">{COMPANY.name}</strong> respects your privacy and processes personal information in line with India’s Digital Personal Data Protection Act, 2023 (DPDP Act). This policy explains how contact details submitted through this website are handled.
          </p>
          <h2 className="text-xl font-bold text-[#0B2545]">1. Information We Collect</h2>
          <p>
            When you submit an enquiry or quotation request, we may collect your full name, company name, business phone number, email address, project city, scope details, and optional technical drawing attachments (PDF/DWG).
          </p>
          <h2 className="text-xl font-bold text-[#0B2545]">2. Purpose of Processing</h2>
          <p>
            We use your data solely to review project requirements, prepare quotations, coordinate site walkdowns, respond to technical queries, and maintain necessary business records. We do not sell or trade personal data.
          </p>
          <h2 className="text-xl font-bold text-[#0B2545]">3. Cookies &amp; Analytics</h2>
          <p>
            This website stores essential preference data (such as your consent notice selection) locally in your browser. Third-party analytics tags (such as Google Analytics 4) remain inactive by default until formally configured and consented to.
          </p>
          <h2 className="text-xl font-bold text-[#0B2545]">4. Data Principal Rights &amp; Withdrawal of Consent</h2>
          <p>
            Under the DPDP Act, 2023, you may request access, correction, erasure of submitted personal data, or withdraw consent for follow-up communication at any time by emailing{' '}
            <a href={COMPANY.emailHref} className="font-semibold text-[#0B2545] underline">
              {COMPANY.email}
            </a>
            .
          </p>
          <h2 className="text-xl font-bold text-[#0B2545]">5. Data Fiduciary Contact</h2>
          <p className="text-sm text-[#1D2733]">
            {COMPANY.name} · {COMPANY.headOffice.full} · Email: {COMPANY.email} · WhatsApp: {COMPANY.phonePrimary}
          </p>
        </div>
      </section>
    </main>
  );
};

export const TermsPage: React.FC = () => {
  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'Terms of Use', path: '/terms/' },
    ],
    []
  );

  useSeo({
    title: 'Terms of Use | USBG Composite Solutions',
    description:
      'Terms and conditions governing use of the USBG Composite Solutions website and technical information.',
    path: '/terms/',
    breadcrumbs,
  });

  return (
    <main id="main-content">
      <section className="bg-[#0B2545] text-white usbg-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <h1 className="mt-6 text-3xl sm:text-4xl font-extrabold text-white">Terms of Use</h1>
        </div>
      </section>

      <section className="bg-white usbg-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-base text-slate-600 leading-relaxed">
          <h2 className="text-xl font-bold text-[#0B2545]">1. Informational Content</h2>
          <p>
            Descriptions of composite piping, corrosion protection linings, industrial maintenance, and FRP structural products on this site are provided for general engineering awareness. Final scope, resin selection, design specifications, and pricing are governed solely by mutually signed commercial quotations or contracts.
          </p>
          <h2 className="text-xl font-bold text-[#0B2545]">2. Standards &amp; Verification</h2>
          <p>
            Any industry standards or management-system references displayed in brochure summaries remain subject to explicit verification against active project certificates and client tender specifications prior to contract execution.
          </p>
          <h2 className="text-xl font-bold text-[#0B2545]">3. Intellectual Property</h2>
          <p>
            Text, page structures, and brand marks belonging to {COMPANY.name} may not be reproduced commercially without written permission.
          </p>
          <h2 className="text-xl font-bold text-[#0B2545]">4. Governing Law</h2>
          <p>
            These website terms are governed by the laws of India, with jurisdiction aligned to Maharashtra courts.
          </p>
        </div>
      </section>
    </main>
  );
};

export const NotFoundPage: React.FC = () => {
  useSeo({
    title: 'Page Not Found | USBG Composite Solutions',
    description: 'The requested page could not be found on USBG Composite Solutions.',
    path: '/404/',
    noindex: true,
  });

  return (
    <main id="main-content" className="min-h-[70vh] flex items-center bg-[#F5F7FA]">
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-20 text-center space-y-5">
        <p className="font-condensed font-bold text-6xl text-[#C8102E] tabular-nums">404</p>
        <h1 className="text-3xl font-extrabold text-[#0B2545]">Page Not Found</h1>
        <p className="text-base text-slate-600">
          The page you are looking for may have moved or does not exist. Explore our services or return to the homepage.
        </p>
        <div className="pt-3 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="min-h-[44px] px-6 py-2.5 inline-flex items-center gap-2 rounded-md bg-[#0B2545] text-white text-sm font-semibold hover:bg-[#071A33]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/services/"
            className="min-h-[44px] px-6 py-2.5 inline-flex items-center rounded-md border border-[#0B2545] text-[#0B2545] text-sm font-semibold hover:bg-white"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </main>
  );
};
