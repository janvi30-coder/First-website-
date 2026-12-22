import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CtaBand } from '../components/CtaBand';
import { FaqAccordion } from '../components/FaqAccordion';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { COMPANY, IMAGES, SITE_URL } from '../data/company';
import { RESOURCES, type ResourceArticle } from '../data/resources';
import { getServiceBySlug, type ServiceItem } from '../data/services';
import { Link } from '../utils/router';
import { useSeo } from '../utils/seo';

const HUB_FAQS = [
  {
    question: 'Does USBG execute projects across all states in India?',
    answer:
      'Yes. Headquartered in Bhiwandi, Mumbai (Maharashtra), with corporate offices across 14 industrial cities, USBG Composite Solutions provides PAN India project execution and fast mobilization for shutdown projects.',
  },
  {
    question: 'Can one contractor handle both composite piping and tank linings?',
    answer:
      'Yes. USBG provides single-source execution across composite piping (FRP/GRP, HDPE, PPH, PVC/CPVC/UPVC), corrosion protection linings, tank installation/rehabilitation, and FRP structural products.',
  },
  {
    question: 'What details help speed up a quotation?',
    answer:
      'Sharing site location, chemical media and temperature, approximate line size or tank capacity, project type (new installation vs. shutdown repair), and any PDF/DWG drawings helps us prepare a clear, accurate quote.',
  },
];

export const ResourcesHubPage: React.FC = () => {
  const [category, setCategory] = useState('All');

  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'Resources', path: '/resources/' },
    ],
    []
  );

  const schemas = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HUB_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
    []
  );

  useSeo({
    title: 'Engineering Resources & Blog | USBG Composite India',
    description:
      'Technical guides on FRP vs steel piping, HDPE butt fusion jointing, acid tank linings, plant shutdown planning, and FRP grating selection.',
    path: '/resources/',
    image: IMAGES.compositePiping,
    breadcrumbs,
    schemas,
  });

  const categories = ['All', 'Composite Piping', 'Corrosion Protection', 'Industrial Maintenance', 'FRP Structural Products'];
  const filtered = category === 'All' ? RESOURCES : RESOURCES.filter((r) => r.category === category);

  return (
    <main id="main-content">
      <section className="bg-[#0B2545] text-white usbg-section">
        <div className="usbg-container">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <div className="mt-6 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Engineering Guides &amp; Resources
            </h1>
            <p className="mt-4 text-lg text-white/85 leading-relaxed">
              Practical field guides written for plant maintenance engineers, procurement teams, and project managers working with composite piping and corrosion protection.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white usbg-section">
        <div className="usbg-container">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-6 mb-6 border-b border-slate-200">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#0B2545] text-white'
                    : 'bg-[#F5F7FA] text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((article) => (
              <article
                key={article.slug}
                className="usbg-card-media hover:border-[#0B2545]"
              >
                <Link to={`/resources/${article.slug}/`} className="relative block h-48 bg-[#071A33] overflow-hidden">
                  <ImageWithFallback
                    src={article.image}
                    alt={article.imageAlt}
                    width={640}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                  <div aria-hidden="true" className="usbg-photo-overlay" />
                </Link>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-xs text-slate-500">
                      <span>{article.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{article.publishedDate}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{article.readTime}</span>
                    </p>
                    <h2 className="mt-2 text-xl font-bold text-[#0B2545] leading-snug">
                      <Link to={`/resources/${article.slug}/`} className="hover:text-[#C8102E] transition-colors">
                        {article.title}
                      </Link>
                    </h2>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{article.excerpt}</p>
                  </div>
                  <Link
                    to={`/resources/${article.slug}/`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#C8102E] hover:underline"
                  >
                    <span>Read full guide</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FA] usbg-section border-t border-[#DFE5EE]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2545] mb-6">
            Common Enquiry Questions
          </h2>
          <FaqAccordion items={HUB_FAQS} />
        </div>
      </section>

      <CtaBand />
    </main>
  );
};

export const ResourceDetailPage: React.FC<{ article: ResourceArticle }> = ({ article }) => {
  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'Resources', path: '/resources/' },
      { name: article.shortTitle, path: `/resources/${article.slug}/` },
    ],
    [article]
  );

  const schemas = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.seoDescription,
        image: `${SITE_URL}${article.image}`,
        author: {
          '@type': 'Organization',
          name: COMPANY.name,
        },
        publisher: {
          '@type': 'Organization',
          name: COMPANY.name,
          logo: {
            '@type': 'ImageObject',
            url: `${SITE_URL}/favicon.svg`,
          },
        },
        mainEntityOfPage: `${SITE_URL}/resources/${article.slug}/`,
      },
    ],
    [article]
  );

  useSeo({
    title: article.seoTitle,
    description: article.seoDescription,
    path: `/resources/${article.slug}/`,
    image: article.image,
    type: 'article',
    breadcrumbs,
    schemas,
  });

  const relatedServices = article.relatedServiceSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is ServiceItem => Boolean(s));

  return (
    <main id="main-content">
      <section className="bg-[#0B2545] text-white usbg-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <p className="mt-6 usbg-label text-[#F5B700]">
            <span>{article.category}</span>
            <span aria-hidden="true"> · </span>
            <span>{article.publishedDate}</span>
            <span aria-hidden="true"> · </span>
            <span>{article.readTime}</span>
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            {article.title}
          </h1>
          <p className="mt-4 text-sm text-white/75">By {article.author}</p>
        </div>
      </section>

      <article className="bg-white usbg-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="relative h-64 sm:h-96 rounded-lg overflow-hidden border border-[#DFE5EE] bg-[#071A33]">
            <ImageWithFallback
              src={article.image}
              alt={article.imageAlt}
              width={900}
              height={540}
              loading="eager"
              className="w-full h-full object-cover"
            />
            <div aria-hidden="true" className="usbg-photo-overlay" />
          </div>

          <p className="text-lg text-slate-700 leading-relaxed font-medium">{article.excerpt}</p>

          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-4">
              <h2 className="text-2xl font-bold text-[#0B2545]">{sec.heading}</h2>
              {sec.paragraphs.map((p, i) => (
                <p key={i} className="text-base text-slate-600 leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="space-y-2 pt-1 text-base text-slate-700">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span className="text-[#C8102E] font-bold">·</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {relatedServices.length > 0 && (
            <div className="pt-8 border-t border-slate-200">
              <h2 className="text-xl font-bold text-[#0B2545] mb-4">Related USBG Services</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedServices.map((svc) => (
                  <Link
                    key={svc.slug}
                    to={`/services/${svc.slug}/`}
                    className="usbg-card hover:border-[#0B2545] flex items-center justify-between gap-3"
                  >
                    <span className="text-sm font-bold text-[#0B2545]">{svc.shortName}</span>
                    <ArrowRight className="w-4 h-4 text-[#C8102E] shrink-0" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      <CtaBand />
    </main>
  );
};
