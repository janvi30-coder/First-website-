import React from 'react';
import { Chatbot } from './components/Chatbot';
import { CookieBanner } from './components/CookieBanner';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { getIndustryBySlug } from './data/industries';
import { getLocationBySlug } from './data/locations';
import { getProjectBySlug } from './data/projects';
import { getResourceBySlug } from './data/resources';
import { getServiceBySlug } from './data/services';
import { AboutPage } from './pages/AboutPage';
import { ContactPage, RequestQuotePage } from './pages/ContactQuotePages';
import { HomePage } from './pages/HomePage';
import { IndustriesHubPage, IndustryDetailPage } from './pages/IndustriesPages';
import { NotFoundPage, PrivacyPolicyPage, TermsPage } from './pages/LegalPages';
import { LocationDetailPage, LocationsHubPage } from './pages/LocationsPages';
import { ProjectDetailPage, ProjectsPage } from './pages/ProjectsPages';
import { CertificationsPage, QualitySafetyPage } from './pages/QualityCertificationsPages';
import { ResourceDetailPage, ResourcesHubPage } from './pages/ResourcesPages';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesHubPage } from './pages/ServicesHubPage';
import { RouterProvider, useRouter, useScrollReveal } from './utils/router';

const AppRoutes: React.FC = () => {
  const { path } = useRouter();
  useScrollReveal();

  let page: React.ReactNode = null;
  let serviceContext: string | undefined;

  if (path === '/') {
    page = <HomePage />;
  } else if (path === '/about/') {
    page = <AboutPage />;
  } else if (path === '/services/') {
    page = <ServicesHubPage />;
  } else if (path.startsWith('/services/')) {
    const slug = path.replace(/^\/services\//, '').replace(/\/$/, '');
    const service = getServiceBySlug(slug);
    if (service) {
      serviceContext = service.name;
      page = <ServiceDetailPage service={service} />;
    } else {
      page = <NotFoundPage />;
    }
  } else if (path === '/industries/') {
    page = <IndustriesHubPage />;
  } else if (path.startsWith('/industries/')) {
    const slug = path.replace(/^\/industries\//, '').replace(/\/$/, '');
    const industry = getIndustryBySlug(slug);
    page = industry ? <IndustryDetailPage industry={industry} /> : <NotFoundPage />;
  } else if (path === '/projects/') {
    page = <ProjectsPage />;
  } else if (path.startsWith('/projects/')) {
    const slug = path.replace(/^\/projects\//, '').replace(/\/$/, '');
    const project = getProjectBySlug(slug);
    page = project ? <ProjectDetailPage project={project} /> : <NotFoundPage />;
  } else if (path === '/quality-safety/') {
    page = <QualitySafetyPage />;
  } else if (path === '/certifications/') {
    page = <CertificationsPage />;
  } else if (path === '/locations/') {
    page = <LocationsHubPage />;
  } else if (path.startsWith('/locations/')) {
    const slug = path.replace(/^\/locations\//, '').replace(/\/$/, '');
    const location = getLocationBySlug(slug);
    page = location ? <LocationDetailPage location={location} /> : <NotFoundPage />;
  } else if (path === '/contact/') {
    page = <ContactPage />;
  } else if (path === '/request-quote/') {
    page = <RequestQuotePage />;
  } else if (path === '/resources/') {
    page = <ResourcesHubPage />;
  } else if (path.startsWith('/resources/')) {
    const slug = path.replace(/^\/resources\//, '').replace(/\/$/, '');
    const article = getResourceBySlug(slug);
    page = article ? <ResourceDetailPage article={article} /> : <NotFoundPage />;
  } else if (path === '/privacy-policy/') {
    page = <PrivacyPolicyPage />;
  } else if (path === '/terms/') {
    page = <TermsPage />;
  } else {
    page = <NotFoundPage />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1D2733]">
      <Header />
      <div className="flex-1">{page}</div>
      <Footer />
      <FloatingActions serviceContext={serviceContext} />
      <Chatbot />
      <CookieBanner />
    </div>
  );
};

export default function App() {
  return (
    <RouterProvider>
      <AppRoutes />
    </RouterProvider>
  );
}
