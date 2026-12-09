import { lazy, Suspense, useEffect } from 'react';
import { OverlaysProvider } from '@blueprintjs/core';
import { useTranslation } from 'react-i18next';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { SiteDataProvider, useSiteData } from './context/SiteDataContext';
import { CaseFileProvider } from './context/CaseFileContext';
import { isApiConfigured } from './services/sarApi';
import { ErrorBoundary } from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import DemoVideo from './components/DemoVideo';
import Mission from './components/Mission';
import SeeThrough from './components/SeeThrough';
import Detective from './components/Detective';
import Method from './components/Method';
import SubmissionFacet from './components/SubmissionFacet';
import Team from './components/Team';
import Footer from './components/Footer';
import { CoachmarksProvider, Coachmark, CoachmarkTriggers, TourBeacon } from './components/Coachmarks';
import './index.css';

/* Deferred until they are actually needed: the atlas pulls Leaflet, the case
   file pulls the Blueprint table, and the chat is only opened on demand. Each
   one is a separate chunk, so none of them delays the first paint. */
const AtlasSection = lazy(() => import('./components/AtlasSection'));
const CaseFileOverlay = lazy(() => import('./components/CaseFileOverlay'));
const AIChat = lazy(() => import('./components/AIChat'));

function AppContent() {
  const { language } = useLanguage();
  const { isDark } = useTheme();
  const { t } = useTranslation();
  const { loading, apiReady } = useSiteData();

  useEffect(() => {
    document.title = `${t('footer.brand')} · ${t('app.tagline')}`;
  }, [language, t]);

  return (
    <div className={`${isDark ? 'bp6-dark' : 'bp6-light'} app-shell`}>
      <a className="skip-link" href="#main-content">
        {t('common.skipToContent')}
      </a>
      <a
        className="judges-ribbon"
        href="https://github.com/gaballahtech/Sothis-Echo"
        target="_blank"
        rel="noopener noreferrer"
        data-testid="judges-ribbon"
      >
        {t('common.judgesRibbon')}
      </a>
      <Navbar />
      {apiReady && !isApiConfigured() && !loading ? (
        <div className="demo-banner" role="status">
          {t('common.demoBanner')}
        </div>
      ) : null}
      <div className="app-frame">
        <Sidebar />
        <main id="main-content" className="app-main" tabIndex={-1}>
          <Hero />
          <DemoVideo />
          <Mission />
          <SeeThrough />
          <Suspense fallback={null}>
            <AtlasSection />
          </Suspense>
          <Detective />
          <Method />
          <SubmissionFacet />
          <Team />
        </main>
      </div>
      <Footer />
      <CoachmarkTriggers />
      <Coachmark />
      <TourBeacon />
      <Suspense fallback={<div className="case-file-loading" role="status">Loading case file…</div>}>
        <CaseFileOverlay />
      </Suspense>
      <Suspense fallback={null}>
        <AIChat />
      </Suspense>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <SiteDataProvider>
          <CaseFileProvider>
            <CoachmarksProvider>
              <OverlaysProvider>
                <ErrorBoundary>
                  <AppContent />
                </ErrorBoundary>
              </OverlaysProvider>
            </CoachmarksProvider>
          </CaseFileProvider>
        </SiteDataProvider>
      </ThemeProvider>
    </LanguageProvider>
  );
}
