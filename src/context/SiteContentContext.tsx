import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_SITE_CONTENT,
  type CustomPage,
  type ModuleItem,
  type PartnerLogo,
  type SessionItem,
  type SiteContentState,
  type ThemeConfig,
} from '../data/diplomadoData';

const STORAGE_KEY = 'efci_guatemala_site_content_v1';
const OWNER_SESSION_KEY = 'efci_owner_unlocked_v1';
const AUTHORIZED_OWNER_EMAIL = 'claudinaisabel.rivera@gmail.com';

export type ActiveEditorTarget =
  | null
  | { type: 'theme' }
  | { type: 'brand-logos' }
  | { type: 'hero' }
  | { type: 'intro' }
  | { type: 'acknowledgment' }
  | { type: 'program-map' }
  | { type: 'session'; sessionId: string }
  | { type: 'new-session' }
  | { type: 'footer' }
  | { type: 'new-page' };

interface SiteContentContextValue {
  content: SiteContentState;
  isOwnerUnlocked: boolean;
  ownerPromptOpen: boolean;
  setOwnerPromptOpen: (val: boolean) => void;
  downloadModalOpen: boolean;
  setDownloadModalOpen: (val: boolean) => void;
  verifyOwnerAccess: (email: string) => boolean;
  lockOwnerMode: () => void;
  isEditMode: boolean;
  setIsEditMode: (val: boolean) => void;
  activePageId: string;
  setActivePageId: (pageId: string) => void;
  navigateToPage: (pageId: string) => void;
  editorTarget: ActiveEditorTarget;
  setEditorTarget: (target: ActiveEditorTarget) => void;
  storageWarning: string | null;
  clearStorageWarning: () => void;
  updateTheme: (theme: ThemeConfig) => void;
  updateBrand: (brand: SiteContentState['brand']) => void;
  updatePartnerLogos: (title: string, logos: PartnerLogo[]) => void;
  updateHero: (hero: SiteContentState['hero']) => void;
  updateIntro: (intro: SiteContentState['intro']) => void;
  updateAcknowledgment: (acknowledgment: SiteContentState['acknowledgment']) => void;
  updateProgramMap: (
    programMap: SiteContentState['programMap'],
    modules: ModuleItem[],
  ) => void;
  updateSessionsSection: (sessionsSection: SiteContentState['sessionsSection']) => void;
  updateSession: (session: SessionItem) => void;
  addSession: (session: SessionItem) => void;
  deleteSession: (sessionId: string) => void;
  updateFooter: (footer: SiteContentState['footer']) => void;
  addCustomPage: (page: CustomPage) => void;
  updateCustomPage: (page: CustomPage) => void;
  deleteCustomPage: (pageId: string) => void;
  importContentJson: (rawJson: string) => { ok: boolean; message: string };
  resetToDefaults: () => void;
}

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

export function resolveAssetUrl(url: string | undefined): string {
  if (!url) return '';
  const trimmed = url.trim();
  if (!trimmed) return '';
  const base = import.meta.env.BASE_URL || '/';
  if (
    trimmed.startsWith('/src/assets/') ||
    trimmed.startsWith('/assets/') ||
    trimmed.startsWith('/html-css/')
  ) {
    if (base !== '/' && trimmed.startsWith(base)) {
      return trimmed;
    }
    return `${base.replace(/\/$/, '')}${trimmed}`;
  }
  return trimmed;
}

export function sanitizeMediaUrl(url: string | undefined): string {
  if (!url) return '';
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (
    trimmed.startsWith('/') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('data:image/') ||
    trimmed.startsWith('data:video/') ||
    trimmed.startsWith('data:audio/') ||
    trimmed.startsWith('data:application/pdf')
  ) {
    return resolveAssetUrl(trimmed);
  }
  return '';
}

export function getEmbedVideoUrl(url: string): { kind: 'youtube' | 'vimeo' | 'direct'; src: string } {
  const clean = sanitizeMediaUrl(url);
  if (!clean) return { kind: 'direct', src: '' };

  const ytMatch = clean.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{6,})/,
  );
  if (ytMatch) {
    return { kind: 'youtube', src: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}` };
  }

  const vimeoMatch = clean.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch) {
    return { kind: 'vimeo', src: `https://player.vimeo.com/video/${vimeoMatch[1]}` };
  }

  return { kind: 'direct', src: clean };
}

export function readFileAsDataUrl(file: File, maxMb = 3.5): Promise<string> {
  return new Promise((resolve, reject) => {
    if (file.size > maxMb * 1024 * 1024) {
      reject(
        new Error(
          `El archivo "${file.name}" supera ${maxMb} MB. Para archivos pesados usa un enlace URL directo o YouTube/Vimeo.`,
        ),
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('No se pudo leer el archivo seleccionado.'));
      }
    };
    reader.onerror = () => reject(new Error('Error al cargar el archivo.'));
    reader.readAsDataURL(file);
  });
}

function loadSavedContent(): SiteContentState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_CONTENT;
    const parsed = JSON.parse(raw) as Partial<SiteContentState>;

    const baseHero = { ...DEFAULT_SITE_CONTENT.hero, ...(parsed.hero ?? {}) };
    if (baseHero.primaryCtaLabel === 'Navegar las 13 Sesiones') {
      baseHero.primaryCtaLabel = DEFAULT_SITE_CONTENT.hero.primaryCtaLabel;
    }
    if (Array.isArray(baseHero.metrics)) {
      baseHero.metrics = baseHero.metrics.map((m) =>
        m.id === 'm2' && m.value === '13' ? { ...m, value: '14' } : m,
      );
    }

    const baseSessionsSection = {
      ...DEFAULT_SITE_CONTENT.sessionsSection,
      ...(parsed.sessionsSection ?? {}),
    };
    if (baseSessionsSection.title === 'Navega las 13 sesiones paso a paso') {
      baseSessionsSection.title = DEFAULT_SITE_CONTENT.sessionsSection.title;
    }

    const baseFooter = { ...DEFAULT_SITE_CONTENT.footer, ...(parsed.footer ?? {}) };
    if (
      baseFooter.subtitle ===
      'Memoria formativa interactiva · 5 Módulos · 13 Sesiones · Articulación Comunitaria y Municipal'
    ) {
      baseFooter.subtitle = DEFAULT_SITE_CONTENT.footer.subtitle;
    }

    const defaultSession14 = DEFAULT_SITE_CONTENT.sessions.find(
      (s) => s.id === 'sesion-14',
    );
    const savedSessions =
      Array.isArray(parsed.sessions) && parsed.sessions.length > 0
        ? [...parsed.sessions]
        : [...DEFAULT_SITE_CONTENT.sessions];
    if (defaultSession14 && !savedSessions.some((s) => s.id === 'sesion-14')) {
      savedSessions.push(defaultSession14);
    }

    const savedModules =
      Array.isArray(parsed.modules) && parsed.modules.length > 0
        ? parsed.modules.map((m) =>
            m.id === 5 && !m.sessionNumbers.includes(14)
              ? { ...m, sessionNumbers: [...m.sessionNumbers, 14] }
              : m,
          )
        : DEFAULT_SITE_CONTENT.modules;

    const baseAcknowledgment = {
      ...DEFAULT_SITE_CONTENT.acknowledgment,
      ...(parsed.acknowledgment ?? {}),
    };
    if (
      baseAcknowledgment.secondaryImageUrl ===
      '/src/assets/images/modulo_microproyectos_impacto_1796183236458.jpg'
    ) {
      baseAcknowledgment.secondaryImageUrl =
        DEFAULT_SITE_CONTENT.acknowledgment.secondaryImageUrl;
    }

    return {
      ...DEFAULT_SITE_CONTENT,
      ...parsed,
      brand: { ...DEFAULT_SITE_CONTENT.brand, ...(parsed.brand ?? {}) },
      hero: baseHero,
      intro: { ...DEFAULT_SITE_CONTENT.intro, ...(parsed.intro ?? {}) },
      acknowledgment: baseAcknowledgment,
      programMap: { ...DEFAULT_SITE_CONTENT.programMap, ...(parsed.programMap ?? {}) },
      sessionsSection: baseSessionsSection,
      theme: { ...DEFAULT_SITE_CONTENT.theme, ...(parsed.theme ?? {}) },
      footer: baseFooter,
      modules: savedModules,
      sessions: savedSessions,
      partnerLogos: Array.isArray(parsed.partnerLogos) ? parsed.partnerLogos : [],
      customPages: Array.isArray(parsed.customPages) ? parsed.customPages : [],
    };
  } catch {
    return DEFAULT_SITE_CONTENT;
  }
}

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContentState>(() => loadSavedContent());
  const [isOwnerUnlocked, setIsOwnerUnlocked] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(OWNER_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [ownerPromptOpen, setOwnerPromptOpen] = useState(false);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [isEditModeState, setIsEditModeState] = useState(false);
  const [activePageId, setActivePageId] = useState<string>(() => {
    const rawHash = window.location.hash.replace(/^#/, '').trim();
    if (!rawHash || rawHash === 'inicio') return 'home';
    return rawHash;
  });
  const [editorTarget, setEditorTarget] = useState<ActiveEditorTarget>(null);
  const [storageWarning, setStorageWarning] = useState<string | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      const rawHash = window.location.hash.replace(/^#/, '').trim();
      setActivePageId(!rawHash || rawHash === 'inicio' ? 'home' : rawHash);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('propietaria') === '1' && !isOwnerUnlocked) {
      setOwnerPromptOpen(true);
    }
  }, [isOwnerUnlocked]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        if (isOwnerUnlocked) {
          setIsEditModeState((prev) => !prev);
        } else {
          setOwnerPromptOpen(true);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOwnerUnlocked]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--font-display', content.theme.headingFont);
    root.style.setProperty('--font-sans', content.theme.bodyFont);
    root.style.setProperty('--app-bg', content.theme.backgroundColor);
    root.style.setProperty('--app-text', content.theme.textColor);
    root.style.setProperty('--app-primary', content.theme.primaryColor);
    root.style.setProperty('--app-accent', content.theme.accentColor);
  }, [content.theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    } catch {
      setStorageWarning(
        'Se alcanzó el límite de almacenamiento local del navegador. Usa enlaces URL para archivos multimedia grandes o exporta un respaldo JSON.',
      );
    }
  }, [content]);

  const setIsEditMode = useCallback(
    (val: boolean) => {
      if (val && !isOwnerUnlocked) {
        setOwnerPromptOpen(true);
        return;
      }
      setIsEditModeState(val);
    },
    [isOwnerUnlocked],
  );

  const verifyOwnerAccess = useCallback((email: string) => {
    const ok = email.trim().toLowerCase() === AUTHORIZED_OWNER_EMAIL;
    if (ok) {
      setIsOwnerUnlocked(true);
      setIsEditModeState(true);
      setOwnerPromptOpen(false);
      try {
        window.sessionStorage.setItem(OWNER_SESSION_KEY, 'true');
      } catch {
        // Ignore sessionStorage restrictions
      }
    }
    return ok;
  }, []);

  const lockOwnerMode = useCallback(() => {
    setIsEditModeState(false);
    setIsOwnerUnlocked(false);
    setEditorTarget(null);
    try {
      window.sessionStorage.removeItem(OWNER_SESSION_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const clearStorageWarning = useCallback(() => setStorageWarning(null), []);

  const navigateToPage = useCallback((pageId: string) => {
    setActivePageId(pageId);
    const nextHash = pageId === 'home' ? '#inicio' : `#${pageId}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const updateTheme = useCallback((theme: ThemeConfig) => {
    setContent((prev) => ({ ...prev, theme }));
  }, []);

  const updateBrand = useCallback((brand: SiteContentState['brand']) => {
    setContent((prev) => ({ ...prev, brand }));
  }, []);

  const updatePartnerLogos = useCallback((title: string, partnerLogos: PartnerLogo[]) => {
    setContent((prev) => ({ ...prev, partnerLogosTitle: title, partnerLogos }));
  }, []);

  const updateHero = useCallback((hero: SiteContentState['hero']) => {
    setContent((prev) => ({ ...prev, hero }));
  }, []);

  const updateIntro = useCallback((intro: SiteContentState['intro']) => {
    setContent((prev) => ({ ...prev, intro }));
  }, []);

  const updateAcknowledgment = useCallback(
    (acknowledgment: SiteContentState['acknowledgment']) => {
      setContent((prev) => ({ ...prev, acknowledgment }));
    },
    [],
  );

  const updateProgramMap = useCallback(
    (programMap: SiteContentState['programMap'], modules: ModuleItem[]) => {
      setContent((prev) => ({ ...prev, programMap, modules }));
    },
    [],
  );

  const updateSessionsSection = useCallback(
    (sessionsSection: SiteContentState['sessionsSection']) => {
      setContent((prev) => ({ ...prev, sessionsSection }));
    },
    [],
  );

  const updateSession = useCallback((updated: SessionItem) => {
    setContent((prev) => ({
      ...prev,
      sessions: prev.sessions
        .map((s) => (s.id === updated.id ? updated : s))
        .sort((a, b) => a.number - b.number),
    }));
  }, []);

  const addSession = useCallback((newSession: SessionItem) => {
    setContent((prev) => ({
      ...prev,
      sessions: [...prev.sessions, newSession].sort((a, b) => a.number - b.number),
    }));
  }, []);

  const deleteSession = useCallback((sessionId: string) => {
    setContent((prev) => {
      if (prev.sessions.length <= 1) return prev;
      return {
        ...prev,
        sessions: prev.sessions.filter((s) => s.id !== sessionId),
      };
    });
  }, []);

  const updateFooter = useCallback((footer: SiteContentState['footer']) => {
    setContent((prev) => ({ ...prev, footer }));
  }, []);

  const addCustomPage = useCallback((page: CustomPage) => {
    setContent((prev) => ({
      ...prev,
      customPages: [...prev.customPages, page],
    }));
    setActivePageId(page.id);
  }, []);

  const updateCustomPage = useCallback((updated: CustomPage) => {
    setContent((prev) => ({
      ...prev,
      customPages: prev.customPages.map((p) => (p.id === updated.id ? updated : p)),
    }));
  }, []);

  const deleteCustomPage = useCallback((pageId: string) => {
    setContent((prev) => ({
      ...prev,
      customPages: prev.customPages.filter((p) => p.id !== pageId),
    }));
    setActivePageId((curr) => (curr === pageId ? 'home' : curr));
  }, []);

  const importContentJson = useCallback(
    (rawJson: string): { ok: boolean; message: string } => {
      try {
        const parsed = JSON.parse(rawJson) as Partial<SiteContentState>;
        if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.sessions)) {
          return { ok: false, message: 'El archivo JSON no tiene el formato de EFCI válido.' };
        }
        setContent({
          ...DEFAULT_SITE_CONTENT,
          ...parsed,
          theme: { ...DEFAULT_SITE_CONTENT.theme, ...(parsed.theme ?? {}) },
          brand: { ...DEFAULT_SITE_CONTENT.brand, ...(parsed.brand ?? {}) },
          hero: { ...DEFAULT_SITE_CONTENT.hero, ...(parsed.hero ?? {}) },
          intro: { ...DEFAULT_SITE_CONTENT.intro, ...(parsed.intro ?? {}) },
          acknowledgment: {
            ...DEFAULT_SITE_CONTENT.acknowledgment,
            ...(parsed.acknowledgment ?? {}),
          },
          programMap: { ...DEFAULT_SITE_CONTENT.programMap, ...(parsed.programMap ?? {}) },
          sessionsSection: {
            ...DEFAULT_SITE_CONTENT.sessionsSection,
            ...(parsed.sessionsSection ?? {}),
          },
          footer: { ...DEFAULT_SITE_CONTENT.footer, ...(parsed.footer ?? {}) },
          modules: parsed.modules ?? DEFAULT_SITE_CONTENT.modules,
          sessions: parsed.sessions,
          partnerLogos: parsed.partnerLogos ?? [],
          customPages: parsed.customPages ?? [],
        });
        setActivePageId('home');
        return { ok: true, message: 'Contenido restaurado correctamente.' };
      } catch {
        return { ok: false, message: 'No se pudo leer el archivo JSON.' };
      }
    },
    [],
  );

  const resetToDefaults = useCallback(() => {
    window.localStorage.removeItem(STORAGE_KEY);
    setContent(DEFAULT_SITE_CONTENT);
    setActivePageId('home');
    setEditorTarget(null);
  }, []);

  const isEditMode = isOwnerUnlocked && isEditModeState;

  return (
    <SiteContentContext.Provider
      value={{
        content,
        isOwnerUnlocked,
        ownerPromptOpen,
        setOwnerPromptOpen,
        downloadModalOpen,
        setDownloadModalOpen,
        verifyOwnerAccess,
        lockOwnerMode,
        isEditMode,
        setIsEditMode,
        activePageId,
        setActivePageId,
        navigateToPage,
        editorTarget,
        setEditorTarget,
        storageWarning,
        clearStorageWarning,
        updateTheme,
        updateBrand,
        updatePartnerLogos,
        updateHero,
        updateIntro,
        updateAcknowledgment,
        updateProgramMap,
        updateSessionsSection,
        updateSession,
        addSession,
        deleteSession,
        updateFooter,
        addCustomPage,
        updateCustomPage,
        deleteCustomPage,
        importContentJson,
        resetToDefaults,
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  const ctx = useContext(SiteContentContext);
  if (!ctx) {
    throw new Error('useSiteContent debe usarse dentro de SiteContentProvider');
  }
  return ctx;
}
