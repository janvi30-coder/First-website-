import { useCallback, useEffect, useState } from 'react';

export const CONSENT_STORAGE_KEY = 'usbg_dpdp_consent_v1';
export const CONSENT_VERSION = '1.0';
export const OPEN_COOKIE_SETTINGS_EVENT = 'usbg:open-cookie-settings';
const CONSENT_CHANGED_EVENT = 'usbg:cookie-consent-changed';

export type ConsentCategory = 'essential' | 'analytics' | 'functional';
export type ConsentDecision = 'accepted_all' | 'rejected_non_essential' | 'custom';

export interface CookieConsentRecord {
  version: string;
  decision: ConsentDecision;
  essential: true;
  analytics: boolean;
  functional: boolean;
  updatedAt: string;
}

/**
 * Reads the persisted consent record from localStorage.
 * Safely handles restricted storage and migrates earlier consent formats.
 */
export function getCookieConsent(): CookieConsentRecord | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;

    if (raw === 'accepted') {
      return {
        version: CONSENT_VERSION,
        decision: 'accepted_all',
        essential: true,
        analytics: true,
        functional: true,
        updatedAt: '',
      };
    }

    if (raw === 'essential') {
      return {
        version: CONSENT_VERSION,
        decision: 'rejected_non_essential',
        essential: true,
        analytics: false,
        functional: false,
        updatedAt: '',
      };
    }

    const parsed = JSON.parse(raw) as Partial<CookieConsentRecord> & {
      choice?: string;
      preferences?: boolean;
    };

    if (!parsed || typeof parsed !== 'object') return null;
    if (parsed.version && parsed.version !== CONSENT_VERSION) return null;

    const analytics = Boolean(parsed.analytics);
    const functional =
      typeof parsed.functional === 'boolean' ? parsed.functional : Boolean(parsed.preferences);

    let decision: ConsentDecision = 'custom';
    if (parsed.decision === 'accepted_all' || parsed.choice === 'accepted') {
      decision = 'accepted_all';
    } else if (parsed.decision === 'rejected_non_essential' || parsed.choice === 'essential') {
      decision = 'rejected_non_essential';
    }

    return {
      version: parsed.version || CONSENT_VERSION,
      decision,
      essential: true,
      analytics,
      functional,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : '',
    };
  } catch {
    return null;
  }
}

/**
 * Persists a consent decision, version, and ISO timestamp to localStorage
 * and broadcasts the update so optional scripts can react immediately.
 */
export function saveCookieConsent(
  decision: ConsentDecision,
  analytics: boolean,
  functional: boolean
): CookieConsentRecord {
  const record: CookieConsentRecord = {
    version: CONSENT_VERSION,
    decision,
    essential: true,
    analytics,
    functional,
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Gracefully ignore when browser storage is blocked
    }
    window.dispatchEvent(
      new CustomEvent<CookieConsentRecord>(CONSENT_CHANGED_EVENT, { detail: record })
    );
  }

  return record;
}

/**
 * Helper to gate optional analytics, performance, or preference scripts behind consent.
 */
export function hasConsentFor(category: ConsentCategory): boolean {
  if (category === 'essential') return true;
  const record = getCookieConsent();
  if (!record) return false;
  return category === 'analytics' ? record.analytics : record.functional;
}

/**
 * Programmatically opens the Cookie Preferences modal from anywhere (e.g., footer legal bar).
 */
export function openCookieSettings(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT));
}

/**
 * Subscribes to live consent updates within the current tab and across browser tabs.
 */
export function subscribeToCookieConsent(
  listener: (record: CookieConsentRecord | null) => void
): () => void {
  if (typeof window === 'undefined') return () => {};

  const handleCustom = (event: Event) => {
    const detail = (event as CustomEvent<CookieConsentRecord>).detail;
    listener(detail ?? getCookieConsent());
  };

  const handleStorage = (event: StorageEvent) => {
    if (event.key === CONSENT_STORAGE_KEY) {
      listener(getCookieConsent());
    }
  };

  window.addEventListener(CONSENT_CHANGED_EVENT, handleCustom);
  window.addEventListener('storage', handleStorage);

  return () => {
    window.removeEventListener(CONSENT_CHANGED_EVENT, handleCustom);
    window.removeEventListener('storage', handleStorage);
  };
}

/**
 * React hook for inspecting consent state and gating optional scripts or features.
 */
export function useCookieConsent() {
  const [consent, setConsent] = useState<CookieConsentRecord | null>(() => getCookieConsent());

  useEffect(() => {
    return subscribeToCookieConsent((next) => setConsent(next));
  }, []);

  const isCategoryAllowed = useCallback(
    (category: ConsentCategory) => {
      if (category === 'essential') return true;
      if (!consent) return false;
      return category === 'analytics' ? consent.analytics : consent.functional;
    },
    [consent]
  );

  const updateConsent = useCallback(
    (decision: ConsentDecision, analytics: boolean, functional: boolean) => {
      const saved = saveCookieConsent(decision, analytics, functional);
      setConsent(saved);
      return saved;
    },
    []
  );

  return {
    consent,
    hasDecided: consent !== null,
    isCategoryAllowed,
    saveConsent: updateConsent,
    openSettings: openCookieSettings,
  };
}
