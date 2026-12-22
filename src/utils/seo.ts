import { useEffect } from 'react';
import { COMPANY, IMAGES, SITE_URL } from '../data/company';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface SeoConfig {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  schemas?: Record<string, unknown>[];
  breadcrumbs?: BreadcrumbItem[];
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLinkTag(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function buildOrganizationSchema(): Record<string, unknown> {
  const sameAs = Object.values(COMPANY.socialLinks).filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY.name,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/favicon.svg`,
    foundingDate: String(COMPANY.established),
    founder: {
      '@type': 'Person',
      name: COMPANY.founder,
      jobTitle: COMPANY.founderTitle,
    },
    description: COMPANY.natureOfBusiness,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: COMPANY.phonePrimary,
        contactType: 'sales',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function buildLocalBusinessSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: COMPANY.name,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}${IMAGES.heroPiping}`,
    telephone: COMPANY.phonePrimary,
    email: COMPANY.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${COMPANY.headOffice.line1}, ${COMPANY.headOffice.line2}`,
      addressLocality: 'Bhiwandi, Mumbai',
      addressRegion: COMPANY.headOffice.state,
      postalCode: COMPANY.headOffice.postalCode,
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: COMPANY.headOffice.geo.latitude,
      longitude: COMPANY.headOffice.geo.longitude,
    },
    areaServed: COMPANY.officeCities.map((city) => ({
      '@type': 'City',
      name: city,
    })),
    taxID: COMPANY.gstin,
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function useSeo(config: SeoConfig) {
  useEffect(() => {
    const canonicalPath = config.path === '/' ? '/' : `${config.path.replace(/\/+$/, '')}/`;
    const fullUrl = `${SITE_URL}${canonicalPath}`;
    const imageUrl = config.image
      ? config.image.startsWith('http')
        ? config.image
        : `${SITE_URL}${config.image}`
      : `${SITE_URL}${IMAGES.heroPiping}`;

    document.title = config.title;
    setMetaTag('name', 'description', config.description);
    setMetaTag('name', 'robots', config.noindex ? 'noindex, nofollow' : 'index, follow');

    setLinkTag('canonical', fullUrl);
    setLinkTag('alternate', fullUrl, 'en-IN');

    setMetaTag('property', 'og:type', config.type ?? 'website');
    setMetaTag('property', 'og:site_name', COMPANY.name);
    setMetaTag('property', 'og:locale', 'en_IN');
    setMetaTag('property', 'og:title', config.title);
    setMetaTag('property', 'og:description', config.description);
    setMetaTag('property', 'og:url', fullUrl);
    setMetaTag('property', 'og:image', imageUrl);

    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', config.title);
    setMetaTag('name', 'twitter:description', config.description);
    setMetaTag('name', 'twitter:image', imageUrl);

    // Replace dynamically managed JSON-LD scripts
    document.querySelectorAll('script[data-usbg-schema="true"]').forEach((el) => el.remove());

    const schemaBlocks: Record<string, unknown>[] = [];
    if (config.breadcrumbs && config.breadcrumbs.length > 0) {
      schemaBlocks.push(buildBreadcrumbSchema(config.breadcrumbs));
    }
    if (config.schemas) {
      schemaBlocks.push(...config.schemas);
    }

    schemaBlocks.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.dataset.usbgSchema = 'true';
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }, [
    config.title,
    config.description,
    config.path,
    config.image,
    config.type,
    config.noindex,
    config.schemas,
    config.breadcrumbs,
  ]);
}
