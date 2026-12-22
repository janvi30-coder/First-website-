import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import { Link } from '../utils/router';
import {
  CONSENT_VERSION,
  OPEN_COOKIE_SETTINGS_EVENT,
  useCookieConsent,
} from '../utils/cookieConsent';

function formatTimestamp(iso: string): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export const CookieBanner: React.FC = () => {
  const { consent, hasDecided, saveConsent } = useCookieConsent();
  const [bannerVisible, setBannerVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [functionalEnabled, setFunctionalEnabled] = useState(false);

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  // Show floating banner after a brief non-jarring delay if user has not made a choice yet
  useEffect(() => {
    if (hasDecided) {
      setBannerVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setBannerVisible(true), 600);
    return () => window.clearTimeout(timer);
  }, [hasDecided]);

  // Listen for footer "Cookie Settings" (or programmatic openCookieSettings())
  useEffect(() => {
    const handleOpen = () => {
      triggerRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setAnalyticsEnabled(Boolean(consent?.analytics));
      setFunctionalEnabled(Boolean(consent?.functional));
      setModalOpen(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpen);
  }, [consent]);

  // Modal keyboard accessibility (Esc to close), focus management, and scroll lock
  useEffect(() => {
    if (!modalOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [modalOpen]);

  const handleOpenCustomize = () => {
    triggerRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setAnalyticsEnabled(Boolean(consent?.analytics));
    setFunctionalEnabled(Boolean(consent?.functional));
    setModalOpen(true);
  };

  const handleAcceptAll = () => {
    saveConsent('accepted_all', true, true);
    setModalOpen(false);
    setBannerVisible(false);
  };

  const handleRejectNonEssential = () => {
    saveConsent('rejected_non_essential', false, false);
    setModalOpen(false);
    setBannerVisible(false);
  };

  const handleSaveCustom = () => {
    const decision =
      analyticsEnabled && functionalEnabled
        ? 'accepted_all'
        : !analyticsEnabled && !functionalEnabled
          ? 'rejected_non_essential'
          : 'custom';
    saveConsent(decision, analyticsEnabled, functionalEnabled);
    setModalOpen(false);
    setBannerVisible(false);
  };

  const lastUpdated = consent?.updatedAt ? formatTimestamp(consent.updatedAt) : null;

  return (
    <>
      {/* Slim industrial bottom bar — docked flush at the bottom of the viewport on desktop, directly above the 52px Call/WhatsApp/Quote bar on mobile */}
      {bannerVisible && !modalOpen && (
        <aside
          role="region"
          aria-label="Cookie consent notice"
          className="usbg-consent-enter fixed bottom-[calc(52px+env(safe-area-inset-bottom,0px))] md:bottom-0 left-0 right-0 z-[55] bg-white border-t-2 border-t-[#0B2545] shadow-[0_-6px_28px_rgba(7,26,51,0.12)] md:pb-[env(safe-area-inset-bottom,0px)]"
        >
          <div className="max-w-[1200px] mx-auto px-4 py-3 sm:px-6 md:py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-2.5 md:gap-6">
            <div className="flex items-start md:items-center gap-2.5 min-w-0">
              <span
                aria-hidden="true"
                className="hidden sm:inline-flex w-8 h-8 rounded-[6px] bg-[#0B2545] text-white items-center justify-center shrink-0"
              >
                <ShieldCheck className="w-4 h-4" />
              </span>
              <p className="text-[12.5px] sm:text-[13px] text-[#5B6777] leading-[1.45] min-w-0">
                <strong className="font-display font-bold text-[#0B2545]">
                  Cookies:{' '}
                </strong>
                USBG Composite Solutions uses essential cookies for security and navigation. Optional analytics and preference cookies stay off unless allowed.{' '}
                <Link
                  to="/privacy-policy/"
                  className="font-semibold text-[#C8102E] hover:underline whitespace-nowrap"
                >
                  Privacy Policy
                </Link>
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleOpenCustomize}
                className="min-h-[38px] px-3 rounded-[6px] border border-[#DFE5EE] bg-[#F5F7FA] hover:border-[#0B2545] text-[#0B2545] text-[12.5px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Customize</span>
              </button>
              <button
                type="button"
                onClick={handleRejectNonEssential}
                className="flex-1 sm:flex-none min-h-[38px] px-3.5 rounded-[6px] border border-[#0B2545] bg-white hover:bg-[#F5F7FA] text-[#0B2545] text-[12.5px] font-semibold inline-flex items-center justify-center transition-colors cursor-pointer whitespace-nowrap"
              >
                Reject Non-Essential
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="flex-1 sm:flex-none min-h-[38px] px-4 rounded-[6px] bg-[#C8102E] hover:bg-[#B80F2A] text-white text-[12.5px] font-semibold inline-flex items-center justify-center transition-colors cursor-pointer whitespace-nowrap"
              >
                Accept All
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* Clean B2B Cookie Preferences Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
          role="presentation"
        >
          {/* Backdrop */}
          <div
            aria-hidden="true"
            onClick={() => setModalOpen(false)}
            className="usbg-backdrop-enter absolute inset-0 bg-[#071A33]/65 backdrop-blur-[1px]"
          />

          {/* Dialog */}
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="usbg-cookie-modal-title"
            aria-describedby="usbg-cookie-modal-desc"
            className="usbg-consent-enter relative z-10 w-full max-w-[540px] max-h-[90dvh] flex flex-col bg-white border border-[#DFE5EE] rounded-[8px] shadow-[0_24px_60px_rgba(7,26,51,0.28)] overflow-hidden"
          >
            {/* Header */}
            <header className="bg-[#0B2545] text-white px-6 py-4 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <span
                  aria-hidden="true"
                  className="w-9 h-9 rounded-[6px] bg-white/10 border border-white/15 inline-flex items-center justify-center shrink-0"
                >
                  <ShieldCheck className="w-[18px] h-[18px] text-white" />
                </span>
                <div className="min-w-0">
                  <h2
                    id="usbg-cookie-modal-title"
                    className="font-display font-bold text-lg text-white leading-tight truncate"
                  >
                    Cookie Preferences
                  </h2>
                  <p className="text-[11px] text-white/70 mt-0.5 tabular-nums">
                    USBG Composite Solutions · Policy v{CONSENT_VERSION}
                  </p>
                </div>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close cookie preferences"
                className="w-10 h-10 min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-[6px] text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F5B700]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </header>

            {/* Body */}
            <div className="p-6 space-y-5 overflow-y-auto">
              <div className="space-y-2">
                <p
                  id="usbg-cookie-modal-desc"
                  className="text-sm text-[#5B6777] leading-[1.55]"
                >
                  Manage which cookies USBG Composite Solutions may use during your visit. Changes take effect immediately and can be updated anytime via{' '}
                  <strong className="text-[#0B2545] font-semibold">Cookie Settings</strong> in the footer. Read our{' '}
                  <Link
                    to="/privacy-policy/"
                    onClick={() => setModalOpen(false)}
                    className="font-semibold text-[#C8102E] hover:underline"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
                {lastUpdated && (
                  <p className="text-xs text-[#5B6777] tabular-nums">
                    Current preference saved on {lastUpdated}.
                  </p>
                )}
              </div>

              <div className="space-y-3">
                {/* 1. Essential Cookies (always active, disabled toggle) */}
                <div className="p-4 rounded-[8px] bg-[#F5F7FA] border border-[#DFE5EE] flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p
                        id="usbg-cat-essential"
                        className="text-sm font-bold text-[#0B2545]"
                      >
                        Essential Cookies
                      </p>
                      <span className="text-[11px] font-bold uppercase tracking-[0.06em] px-2 py-0.5 rounded-[4px] bg-[#0B2545] text-[#F5B700]">
                        Always Active
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13px] text-[#5B6777] leading-relaxed">
                      Strictly necessary for reliable page navigation, form protection, session chat state, and storing your consent record.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked="true"
                    aria-labelledby="usbg-cat-essential"
                    disabled
                    className="relative w-11 h-6 rounded-full bg-[#0B2545]/75 opacity-80 cursor-not-allowed shrink-0 mt-0.5"
                  >
                    <span
                      aria-hidden="true"
                      className="block w-4 h-4 rounded-full bg-white shadow-sm translate-x-6"
                    />
                  </button>
                </div>

                {/* 2. Analytics & Performance (default off) */}
                <div className="p-4 rounded-[8px] bg-white border border-[#DFE5EE] flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p
                      id="usbg-cat-analytics"
                      className="text-sm font-bold text-[#0B2545]"
                    >
                      Analytics &amp; Performance
                    </p>
                    <p className="mt-1.5 text-[13px] text-[#5B6777] leading-relaxed">
                      Helps us understand aggregate traffic and improve page speed. Inactive by default and only enabled with your consent.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={analyticsEnabled}
                    aria-labelledby="usbg-cat-analytics"
                    onClick={() => setAnalyticsEnabled((prev) => !prev)}
                    className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer shrink-0 mt-0.5 ${
                      analyticsEnabled ? 'bg-[#0B2545]' : 'bg-[#CBD5E1]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`block w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-150 ${
                        analyticsEnabled ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {/* 3. Functional / Preferences (default off) */}
                <div className="p-4 rounded-[8px] bg-white border border-[#DFE5EE] flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p
                      id="usbg-cat-functional"
                      className="text-sm font-bold text-[#0B2545]"
                    >
                      Functional / Preferences
                    </p>
                    <p className="mt-1.5 text-[13px] text-[#5B6777] leading-relaxed">
                      Remembers optional interface selections such as preferred service categories or regional office views across visits.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={functionalEnabled}
                    aria-labelledby="usbg-cat-functional"
                    onClick={() => setFunctionalEnabled((prev) => !prev)}
                    className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer shrink-0 mt-0.5 ${
                      functionalEnabled ? 'bg-[#0B2545]' : 'bg-[#CBD5E1]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`block w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-150 ${
                        functionalEnabled ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Footer Controls */}
            <footer className="px-6 py-4 bg-[#F5F7FA] border-t border-[#DFE5EE] flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleRejectNonEssential}
                className="min-h-[44px] px-4 rounded-[6px] border border-[#0B2545] bg-white hover:bg-[#F5F7FA] text-[#0B2545] text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                Reject Non-Essential
              </button>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={handleSaveCustom}
                  className="min-h-[44px] px-4 rounded-[6px] bg-[#0B2545] hover:bg-[#071A33] text-white text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Save Preferences
                </button>
                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="min-h-[44px] px-5 rounded-[6px] bg-[#C8102E] hover:bg-[#B80F2A] text-white text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Accept All
                </button>
              </div>
            </footer>
          </div>
        </div>
      )}
    </>
  );
};
