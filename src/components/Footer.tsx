import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../data/company';
import { LOCATIONS } from '../data/locations';
import { SERVICE_CATEGORIES } from '../data/services';
import { openCookieSettings } from '../utils/cookieConsent';
import { Link } from '../utils/router';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#071A33] text-white pb-20 md:pb-0">
      <div className="usbg-container py-10 lg:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Column 1: Brand & Contact (WhatsApp + Email only) */}
          <div className="lg:col-span-4 space-y-3">
            <Link to="/" aria-label="USBG Composite Solutions Home">
              <Logo variant="light" />
            </Link>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              {COMPANY.natureOfBusiness}. Established {COMPANY.established} · {COMPANY.teamStrength}.
            </p>

            <div className="pt-1 space-y-2 text-sm text-white/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-white/65 shrink-0" aria-hidden="true" />
                <span className="leading-snug">{COMPANY.headOffice.full}</span>
              </div>
              <div className="flex items-center gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-white/65 shrink-0" aria-hidden="true" />
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp: {COMPANY.phonePrimary}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-white/65 shrink-0" aria-hidden="true" />
                <a href={COMPANY.emailHref} className="hover:text-white transition-colors break-all">
                  {COMPANY.email}
                </a>
              </div>
            </div>

            <div className="pt-2 text-xs text-white/65 tabular-nums flex flex-wrap gap-x-4 gap-y-1 border-t border-white/10">
              <span>GSTIN: {COMPANY.gstin}</span>
              <span>PAN: {COMPANY.pan}</span>
            </div>
          </div>

          {/* Column 2: Services (2 columns on desktop, 1 column on phones, compact) */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Services</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-sm text-white/80">
              {SERVICE_CATEGORIES.map((cat) => (
                <li key={cat.key}>
                  <Link
                    to={`/services/#${cat.key}`}
                    className="hover:text-white transition-colors font-medium"
                  >
                    {cat.code}. {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="pt-1 text-xs text-white/70">
              <Link to="/services/" className="hover:text-white underline underline-offset-2">
                View all 22 services →
              </Link>
            </p>
          </div>

          {/* Column 3: Company */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Company</h3>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-x-4 gap-y-1.5 text-sm text-white/80">
              <li><Link to="/about/" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/industries/" className="hover:text-white transition-colors">Industries</Link></li>
              <li><Link to="/projects/" className="hover:text-white transition-colors">Projects</Link></li>
              <li><Link to="/quality-safety/" className="hover:text-white transition-colors">Quality &amp; Safety</Link></li>
              <li><Link to="/certifications/" className="hover:text-white transition-colors">Certifications</Link></li>
              <li><Link to="/resources/" className="hover:text-white transition-colors">Resources</Link></li>
              <li><Link to="/contact/" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="/request-quote/" className="text-white font-semibold underline underline-offset-2 hover:text-white/80 transition-colors">Request Quote</Link></li>
            </ul>
          </div>

          {/* Column 4: Corporate Offices */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Offices</h3>
            <div className="flex flex-wrap gap-x-2.5 gap-y-1 text-xs text-white/75 leading-relaxed">
              {LOCATIONS.map((loc) => (
                <Link
                  key={loc.slug}
                  to={`/locations/${loc.slug}/`}
                  className="hover:text-white transition-colors"
                >
                  {loc.city}
                </Link>
              ))}
            </div>
            <p className="pt-1 text-xs text-white/70">
              <Link to="/locations/" className="hover:text-white underline underline-offset-2">
                All 14 offices →
              </Link>
            </p>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-8 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-white/65">
          <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy-policy/" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms/" className="hover:text-white transition-colors">
              Terms of Use
            </Link>
            <Link to="/certifications/" className="hover:text-white transition-colors">
              Standards Note
            </Link>
            <button
              type="button"
              onClick={openCookieSettings}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Cookie Settings
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
