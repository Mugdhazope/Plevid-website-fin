import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AnimationBridge from './routing/AnimationBridge.jsx';
import CursorHalo from './components/motion/CursorHalo.jsx';
import LandingPage from './pages/LandingPage.jsx';

const AboutPage = lazy(() => import('./pages/AboutPage.jsx'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage.jsx'));
const SeasonalEdition2Page = lazy(() => import('./pages/SeasonalEdition2Page.jsx'));
const ServicesPage = lazy(() => import('./pages/ServicesPage.jsx'));
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'));
const CaseStudiesPage = lazy(() => import('./pages/CaseStudiesPage.jsx'));
const KnowledgeHubPage = lazy(() => import('./pages/KnowledgeHubPage.jsx'));
const ExperienceCenterPage = lazy(() => import('./pages/ExperienceCenterPage.jsx'));
const CareersPage = lazy(() => import('./pages/CareersPage.jsx'));

function RouteFallback() {
  return (
    <div
      style={{
        minHeight: '40vh',
        display: 'grid',
        placeItems: 'center',
        fontFamily: 'var(--plevid-font-sans, system-ui)',
        fontSize: 12,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: 'rgba(0,0,0,0.45)',
      }}
      aria-busy="true"
    >
      Loading
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CursorHalo />
      <AnimationBridge />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/seasonal-edition" element={<SeasonalEdition2Page />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/case-studies" element={<CaseStudiesPage />} />
          <Route path="/knowledge-hub" element={<KnowledgeHubPage />} />
          <Route path="/experience-center" element={<ExperienceCenterPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
