import React, { useEffect, useState } from 'react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { COMPANY } from '../data/company';
import { SERVICE_CATEGORIES, getServicesByCategory } from '../data/services';
import { Link, useRouter } from '../utils/router';
import { Logo } from './Logo';

export const Header: React.FC = () => {
  const { path } = useRouter();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [path]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      <header
        className="sticky top-0 left-0 right-0 z-50 bg-white border-b border-[#DFE5EE] text-[#1D2733]"
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="usbg-container h-[68px] flex items-center justify-between gap-6 lg:gap-8">
          {/* Zone 1: Brand Wordmark (USBG + COMPOSITE SOLUTIONS below in red) */}
          <Link to="/" aria-label="USBG Composite Solutions Home" className="whitespace-nowrap shrink-0">
            <Logo variant="dark" compact />
          </Link>

          {/* Zone 2: Nav links in Ink with red underline on hover */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-semibold"
          >
            <Link
              to="/about/"
              data-active={path === '/about/' ? 'true' : 'false'}
              className="usbg-nav-link whitespace-nowrap shrink-0 py-2"
            >
              About
            </Link>

            <div className="relative" onMouseEnter={() => setMegaOpen(true)}>
              <button
                type="button"
                aria-expanded={megaOpen}
                data-active={path.startsWith('/services/') ? 'true' : 'false'}
                onClick={() => setMegaOpen((prev) => !prev)}
                className="usbg-nav-link inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 cursor-pointer"
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${megaOpen ? 'rotate-180' : ''}`} />
              </button>
            </div>

            <Link
              to="/industries/"
              data-active={path.startsWith('/industries/') ? 'true' : 'false'}
              className="usbg-nav-link whitespace-nowrap shrink-0 py-2"
            >
              Industries
            </Link>

            <Link
              to="/locations/"
              data-active={path.startsWith('/locations/') ? 'true' : 'false'}
              className="usbg-nav-link whitespace-nowrap shrink-0 py-2"
            >
              Locations
            </Link>

            <Link
              to="/resources/"
              data-active={path.startsWith('/resources/') ? 'true' : 'false'}
              className="usbg-nav-link whitespace-nowrap shrink-0 py-2"
            >
              Resources
            </Link>
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/request-quote/"
              className="hidden sm:inline-flex items-center justify-center min-h-[48px] px-5 text-sm font-semibold text-white bg-[#C8102E] hover:bg-[#B80F2A] rounded-[6px] transition-colors whitespace-nowrap shrink-0"
            >
              Request Quote
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[6px] text-[#0B2545] hover:bg-[#F5F7FA] transition-colors cursor-pointer"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu for Services grouped A-D */}
        {megaOpen && (
          <div className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-[#DFE5EE] shadow-lg text-[#1D2733]">
            <div className="usbg-container py-8">
              <div className="flex items-center justify-between pb-5 mb-6 border-b border-[#DFE5EE]">
                <div>
                  <p className="text-sm font-bold text-[#0B2545] font-display">
                    Composite Engineering &amp; Corrosion Protection Services
                  </p>
                  <p className="text-xs text-[#5B6777] mt-0.5">
                    Single-source execution across four specialized divisions · PAN India
                  </p>
                </div>
                <Link
                  to="/services/"
                  className="text-sm font-semibold text-[#C8102E] hover:underline whitespace-nowrap"
                >
                  View all 22 services →
                </Link>
              </div>
              <div className="grid grid-cols-4 gap-8">
                {SERVICE_CATEGORIES.map((cat) => {
                  const items = getServicesByCategory(cat.key);
                  return (
                    <div key={cat.key}>
                      <h3 className="text-sm font-bold text-[#0B2545] mb-3 pb-2 border-b border-[#DFE5EE]">
                        {cat.code}. {cat.name}
                      </h3>
                      <ul className="space-y-2">
                        {items.map((service) => (
                          <li key={service.slug}>
                            <Link
                              to={`/services/${service.slug}/`}
                              className="block text-[13px] leading-snug text-[#5B6777] hover:text-[#C8102E] transition-colors"
                            >
                              {service.shortName}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Full-Screen Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-[70] bg-[#0B2545] text-white flex flex-col overflow-y-auto lg:hidden"
        >
          <div className="flex items-center justify-between px-4 h-[68px] border-b border-white/10 shrink-0">
            <Link to="/" onClick={() => setMobileOpen(false)}>
              <Logo variant="light" compact />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="w-11 h-11 flex items-center justify-center rounded-[6px] text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-1">
            {[
              { label: 'Home', to: '/' },
              { label: 'About Us', to: '/about/' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-center min-h-[48px] px-3 text-lg font-semibold text-white hover:bg-white/10 rounded-[6px]"
              >
                {item.label}
              </Link>
            ))}

            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((p) => !p)}
                aria-expanded={mobileServicesOpen}
                className="w-full flex items-center justify-between min-h-[48px] px-3 text-lg font-semibold text-white hover:bg-white/10 rounded-[6px] cursor-pointer"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="mt-1 mb-3 pl-3 pr-2 space-y-4">
                  <Link
                    to="/services/"
                    className="flex items-center min-h-[44px] px-3 text-sm font-semibold text-white underline hover:text-white/80"
                  >
                    View Services Overview →
                  </Link>
                  {SERVICE_CATEGORIES.map((cat) => (
                    <div key={cat.key} className="space-y-1">
                      <p className="px-3 text-xs font-semibold text-white/60">
                        {cat.code}. {cat.name}
                      </p>
                      {getServicesByCategory(cat.key).map((svc) => (
                        <Link
                          key={svc.slug}
                          to={`/services/${svc.slug}/`}
                          className="flex items-center min-h-[44px] px-3 text-sm text-white/90 hover:bg-white/10 rounded-[6px]"
                        >
                          {svc.shortName}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {[
              { label: 'Industries Served', to: '/industries/' },
              { label: 'Projects', to: '/projects/' },
              { label: 'Quality & Safety', to: '/quality-safety/' },
              { label: 'Certifications', to: '/certifications/' },
              { label: 'Corporate Offices', to: '/locations/' },
              { label: 'Resources', to: '/resources/' },
              { label: 'Contact', to: '/contact/' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-center min-h-[48px] px-3 text-lg font-semibold text-white hover:bg-white/10 rounded-[6px]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="px-4 py-6 border-t border-white/10 space-y-3 shrink-0">
            <Link
              to="/request-quote/"
              className="w-full min-h-[48px] flex items-center justify-center bg-[#C8102E] hover:bg-[#B80F2A] text-white font-semibold rounded-[6px]"
            >
              Request a Quote
            </Link>
            <a
              href={COMPANY.phonePrimaryHref}
              className="w-full min-h-[48px] flex items-center justify-center gap-2 border border-white/25 text-white font-semibold rounded-[6px] tabular-nums"
            >
              <Phone className="w-4 h-4" />
              <span>{COMPANY.phonePrimary}</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
};
