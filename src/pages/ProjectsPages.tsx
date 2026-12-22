import React, { useMemo } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CtaBand } from '../components/CtaBand';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { IMAGES } from '../data/company';
import { PROJECTS, type ProjectPlaceholder } from '../data/projects';
import { getServiceBySlug } from '../data/services';
import { Link } from '../utils/router';
import { useSeo } from '../utils/seo';

export const ProjectsPage: React.FC = () => {
  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects/' },
    ],
    []
  );

  useSeo({
    title: 'Project Portfolio & Case Study Templates | USBG',
    description:
      'USBG Composite Solutions project portfolio structure covering composite piping, lining, tank rehabilitation, and FRP grating installations across India.',
    path: '/projects/',
    image: IMAGES.compositePiping,
    breadcrumbs,
  });

  return (
    <main id="main-content">
      <section className="bg-[#0B2545] text-white usbg-section">
        <div className="usbg-container">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <div className="mt-6 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Projects &amp; Case Studies
            </h1>
            <p className="mt-4 text-lg text-white/85 leading-relaxed">
              Structured portfolio templates ready to be populated with client-approved project photographs, verified locations, and handover summaries.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white usbg-section">
        <div className="usbg-container">
          <div className="mb-10 usbg-card flex items-start gap-3 text-sm text-[#1D2733]">
            <Info className="w-5 h-5 text-[#0B2545] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong>Transparency Notice:</strong> To maintain accuracy and compliance, no invented client names, logos, testimonials, or unverified project metrics are published here. Replace the clearly marked <code className="px-1.5 py-0.5 rounded bg-[#F5F7FA] border border-[#DFE5EE] text-xs">[ADD: ...]</code> templates below with verified company records before launch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((project) => (
              <article
                key={project.slug}
                className="usbg-card-media hover:border-[#0B2545]"
              >
                <Link to={`/projects/${project.slug}/`} className="relative block h-48 bg-[#071A33] overflow-hidden">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.imageAlt}
                    width={640}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                  <div aria-hidden="true" className="usbg-photo-overlay" />
                </Link>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-xs text-slate-500">
                      <span>{project.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{project.locationPlaceholder}</span>
                    </p>
                    <h2 className="mt-2 text-lg font-bold text-[#0B2545] leading-snug">
                      <Link to={`/projects/${project.slug}/`} className="hover:text-[#C8102E] transition-colors">
                        {project.title}
                      </Link>
                    </h2>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {project.summaryPlaceholder}
                    </p>
                  </div>
                  <Link
                    to={`/projects/${project.slug}/`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#C8102E] hover:underline"
                  >
                    <span>Open case-study template</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
};

export const ProjectDetailPage: React.FC<{ project: ProjectPlaceholder }> = ({ project }) => {
  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects/' },
      { name: project.category, path: `/projects/${project.slug}/` },
    ],
    [project]
  );

  useSeo({
    title: `${project.category} Case Study Template | USBG`,
    description: `Structured case study placeholder template for ${project.category} projects executed by USBG Composite Solutions across India.`,
    path: `/projects/${project.slug}/`,
    image: project.image,
    noindex: true,
    breadcrumbs,
  });

  const service = getServiceBySlug(project.relatedServiceSlug);

  return (
    <main id="main-content">
      <section className="bg-[#0B2545] text-white usbg-section">
        <div className="usbg-container">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <div className="mt-6 max-w-3xl">
            <p className="usbg-label text-[#F5B700] mb-2">
              {project.category} · Template Placeholder
            </p>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              {project.title}
            </h1>
          </div>
        </div>
      </section>

      <section className="bg-white usbg-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="relative h-72 sm:h-96 rounded-lg overflow-hidden border border-[#DFE5EE] bg-[#071A33]">
            <ImageWithFallback
              src={project.image}
              alt={project.imageAlt}
              width={900}
              height={600}
              className="w-full h-full object-cover"
            />
            <div aria-hidden="true" className="usbg-photo-overlay" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 usbg-card text-sm">
            <div>
              <p className="text-xs text-slate-500">Location</p>
              <p className="font-semibold text-[#0B2545] mt-0.5">{project.locationPlaceholder}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Sector</p>
              <p className="font-semibold text-[#0B2545] mt-0.5">{project.sectorPlaceholder}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Year</p>
              <p className="font-semibold text-[#0B2545] mt-0.5">{project.yearPlaceholder}</p>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B2545] mb-3">Project Summary</h2>
            <p className="text-base text-slate-600 leading-relaxed">{project.summaryPlaceholder}</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B2545] mb-3">Scope Executed</h2>
            <ul className="space-y-2 text-sm sm:text-base text-slate-700">
              {project.scopePlaceholder.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="text-[#C8102E] font-bold">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B2545] mb-3">Outcome &amp; Handover</h2>
            <p className="text-base text-slate-600 leading-relaxed">{project.outcomePlaceholder}</p>
          </div>

          {service && (
            <div className="pt-4 border-t border-slate-200">
              <Link
                to={`/services/${service.slug}/`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C8102E] hover:underline"
              >
                <span>View related service: {service.name}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </main>
  );
};
