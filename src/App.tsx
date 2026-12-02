/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import HomeIntroSection from './components/HomeIntroSection';
import PartnerLogosStrip from './components/PartnerLogosStrip';
import HomeSectionsDirectory from './components/HomeSectionsDirectory';
import ProgramMapSection from './components/ProgramMapSection';
import SessionExplorer from './components/SessionExplorer';
import CreativityLabSection from './components/CreativityLabSection';
import MunicipalHubSection from './components/MunicipalHubSection';
import TransversalToolsSection from './components/TransversalToolsSection';
import Footer from './components/Footer';
import ImageLightbox from './components/ImageLightbox';
import EditorToolbar from './components/editor/EditorToolbar';
import EditSectionModal from './components/editor/EditSectionModal';
import OwnerAuthModal from './components/editor/OwnerAuthModal';
import HtmlCssDownloadModal from './components/HtmlCssDownloadModal';
import CustomPageView from './components/editor/CustomPageView';
import { SiteContentProvider, useSiteContent } from './context/SiteContentContext';

interface LightboxState {
  src: string | null;
  title: string;
  subtitle?: string;
}

function DiplomadoShell() {
  const { content, activePageId, navigateToPage } = useSiteContent();
  const [selectedModuleFilter, setSelectedModuleFilter] = useState<number | 'all'>('all');
  const [activeSessionId, setActiveSessionId] = useState<string>(
    content.sessions[0]?.id ?? 'sesion-01',
  );
  const [lightbox, setLightbox] = useState<LightboxState>({
    src: null,
    title: '',
  });

  const handleSelectModuleAndNavigate = (moduleId: number) => {
    setSelectedModuleFilter(moduleId);
    const firstInModule = content.sessions.find((s) => s.moduleId === moduleId);
    if (firstInModule) {
      setActiveSessionId(firstInModule.id);
    }
    navigateToPage('sesiones');
  };

  const handleSelectModuleWithinPage = (moduleId: number) => {
    setSelectedModuleFilter(moduleId);
    const firstInModule = content.sessions.find((s) => s.moduleId === moduleId);
    if (firstInModule) {
      setActiveSessionId(firstInModule.id);
    }
    const el = document.getElementById('sesiones');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenLightbox = (src: string, title: string, subtitle?: string) => {
    setLightbox({ src, title, subtitle });
  };

  const activeCustomPage =
    !['home', 'sesiones', 'laboratorio', 'municipalidad', 'bienestar'].includes(
      activePageId,
    )
      ? content.customPages.find((p) => p.id === activePageId) ?? null
      : null;

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{ backgroundColor: 'var(--app-bg)', color: 'var(--app-text)' }}
    >
      <Navbar />

      <main className="flex-1">
        {activeCustomPage ? (
          <CustomPageView
            page={activeCustomPage}
            onOpenLightbox={handleOpenLightbox}
          />
        ) : activePageId === 'sesiones' ? (
          <>
            <ProgramMapSection
              onSelectModuleAndScroll={handleSelectModuleWithinPage}
              onOpenLightbox={handleOpenLightbox}
            />
            <SessionExplorer
              selectedModuleFilter={selectedModuleFilter}
              onChangeModuleFilter={setSelectedModuleFilter}
              activeSessionId={activeSessionId}
              onSelectSession={setActiveSessionId}
              onOpenLightbox={handleOpenLightbox}
            />
          </>
        ) : activePageId === 'laboratorio' ? (
          <CreativityLabSection />
        ) : activePageId === 'municipalidad' ? (
          <MunicipalHubSection />
        ) : activePageId === 'bienestar' ? (
          <TransversalToolsSection />
        ) : (
          <>
            <HeroSection onSelectModuleAndNavigate={handleSelectModuleAndNavigate} />
            <HomeIntroSection />
            <PartnerLogosStrip onOpenLightbox={handleOpenLightbox} />
            <HomeSectionsDirectory />
          </>
        )}
      </main>

      <Footer />

      <EditorToolbar />

      <EditSectionModal />

      <OwnerAuthModal />

      <HtmlCssDownloadModal />

      <ImageLightbox
        src={lightbox.src}
        title={lightbox.title}
        subtitle={lightbox.subtitle}
        onClose={() => setLightbox({ src: null, title: '' })}
      />
    </div>
  );
}

export default function App() {
  return (
    <SiteContentProvider>
      <DiplomadoShell />
    </SiteContentProvider>
  );
}
