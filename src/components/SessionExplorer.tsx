import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Image as ImageIcon,
  Maximize2,
  Pencil,
  PlayCircle,
  Plus,
  Search,
  Sparkles,
} from 'lucide-react';
import { type SessionItem } from '../data/diplomadoData';
import {
  getEmbedVideoUrl,
  sanitizeMediaUrl,
  useSiteContent,
} from '../context/SiteContentContext';

interface SessionExplorerProps {
  selectedModuleFilter: number | 'all';
  onChangeModuleFilter: (modId: number | 'all') => void;
  activeSessionId: string;
  onSelectSession: (sessionId: string) => void;
  onOpenLightbox: (src: string, title: string, subtitle?: string) => void;
}

type VisualMode = 'infographic' | 'illustration' | 'secondary' | 'video';

export default function SessionExplorer({
  selectedModuleFilter,
  onChangeModuleFilter,
  activeSessionId,
  onSelectSession,
  onOpenLightbox,
}: SessionExplorerProps) {
  const { content, isEditMode, setEditorTarget } = useSiteContent();
  const { modules, sessions, sessionsSection } = content;

  const [searchTerm, setSearchTerm] = useState('');
  const [visualMode, setVisualMode] = useState<VisualMode>('infographic');

  const filteredSessions = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return sessions.filter((session) => {
      const matchesModule =
        selectedModuleFilter === 'all' || session.moduleId === selectedModuleFilter;
      if (!matchesModule) return false;
      if (!query) return true;
      const haystack = [
        session.title,
        session.subtitle,
        session.spiritFocus,
        session.summary,
        ...session.concepts.map((c) => `${c.title} ${c.description} ${(c.items ?? []).join(' ')}`),
        ...session.dynamics.map((d) => `${d.name} ${d.purpose}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [sessions, selectedModuleFilter, searchTerm]);

  const activeSession: SessionItem = useMemo(() => {
    const found = filteredSessions.find((s) => s.id === activeSessionId);
    if (found) return found;
    return filteredSessions[0] ?? sessions[0];
  }, [filteredSessions, activeSessionId, sessions]);

  useEffect(() => {
    setVisualMode('infographic');
  }, [activeSession.id]);

  const activeModule = useMemo(
    () => modules.find((m) => m.id === activeSession.moduleId) ?? modules[0],
    [modules, activeSession.moduleId],
  );

  const currentIndex = sessions.findIndex((s) => s.id === activeSession.id);
  const prevSession = currentIndex > 0 ? sessions[currentIndex - 1] : null;
  const nextSession =
    currentIndex < sessions.length - 1 ? sessions[currentIndex + 1] : null;

  const handleJumpSession = (session: SessionItem) => {
    if (
      selectedModuleFilter !== 'all' &&
      selectedModuleFilter !== session.moduleId
    ) {
      onChangeModuleFilter(session.moduleId);
    }
    onSelectSession(session.id);
  };

  const validExtraMedia = (activeSession.extraMedia ?? []).filter((m) =>
    Boolean(sanitizeMediaUrl(m.url)),
  );
  const videoEmbed = activeSession.videoUrl
    ? getEmbedVideoUrl(activeSession.videoUrl)
    : null;

  return (
    <section
      id="sesiones"
      className="border-b border-[#E3DACF] py-16 sm:py-20"
      style={{ backgroundColor: 'var(--app-bg)', color: 'var(--app-text)' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p
              className="font-mono text-xs font-medium uppercase tracking-wider"
              style={{ color: 'var(--app-primary)' }}
            >
              {sessionsSection.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              {sessionsSection.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed opacity-80">
              {sessionsSection.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {isEditMode && (
              <button
                type="button"
                onClick={() => setEditorTarget({ type: 'new-session' })}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-xs font-semibold text-white hover:opacity-90"
                style={{ backgroundColor: 'var(--app-primary)' }}
              >
                <Plus className="h-3.5 w-3.5" />
                Nueva sesión
              </button>
            )}

            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7D756C]" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar tema, dinámica o concepto..."
                aria-label="Buscar tema, dinámica o concepto"
                className="w-full rounded-xl border border-[#D7CEC2] bg-white py-2.5 pr-4 pl-10 text-sm text-[#1C1B19] placeholder:text-[#888076] focus:border-[#0E5A5A] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Module filter bar */}
        <div
          role="tablist"
          aria-label="Filtrar sesiones por módulo"
          className="clean-scroll mt-8 flex items-center gap-2 overflow-x-auto pb-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedModuleFilter === 'all'}
            onClick={() => onChangeModuleFilter('all')}
            className="whitespace-nowrap shrink-0 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors duration-150"
            style={
              selectedModuleFilter === 'all'
                ? {
                    borderColor: 'var(--app-primary)',
                    backgroundColor: 'var(--app-primary)',
                    color: '#ffffff',
                  }
                : {
                    borderColor: '#DCD2C5',
                    backgroundColor: '#ffffff',
                    color: '#4F4A44',
                  }
            }
          >
            Todas las sesiones ({sessions.length})
          </button>

          {modules.map((mod) => (
            <button
              key={mod.id}
              type="button"
              role="tab"
              aria-selected={selectedModuleFilter === mod.id}
              onClick={() => {
                onChangeModuleFilter(mod.id);
                const firstInMod = sessions.find((s) => s.moduleId === mod.id);
                if (firstInMod) onSelectSession(firstInMod.id);
              }}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors duration-150"
              style={
                selectedModuleFilter === mod.id
                  ? {
                      borderColor: 'var(--app-primary)',
                      backgroundColor: 'var(--app-primary)',
                      color: '#ffffff',
                    }
                  : {
                      borderColor: '#DCD2C5',
                      backgroundColor: '#ffffff',
                      color: '#4F4A44',
                    }
              }
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor:
                    selectedModuleFilter === mod.id ? '#FFFFFF' : mod.accentHex,
                }}
              />
              {mod.code}: {mod.title}
            </button>
          ))}
        </div>

        {/* Master-detail layout */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Session Index */}
          <aside className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-[#DFD5C8] bg-white">
              <div className="flex items-center justify-between border-b border-[#EAE2D6] px-4 py-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#5E5850]">
                  Índice de Sesiones
                </span>
                <span className="font-mono text-xs text-[#6A635A] tabular-nums">
                  {filteredSessions.length} de {sessions.length}
                </span>
              </div>

              {filteredSessions.length === 0 ? (
                <div className="p-6 text-center text-sm text-[#5E5850]">
                  No se encontraron sesiones para &ldquo;{searchTerm}&rdquo;.
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm('');
                      onChangeModuleFilter('all');
                    }}
                    className="mt-3 block w-full rounded-lg border border-[#D4C9BA] py-2 text-xs font-semibold text-[#0E5A5A] hover:bg-[#FAF7F2]"
                  >
                    Restablecer filtros
                  </button>
                </div>
              ) : (
                <ul className="clean-scroll max-h-[580px] divide-y divide-[#EFE8DD] overflow-y-auto">
                  {filteredSessions.map((session) => {
                    const isActive = session.id === activeSession.id;
                    const mod = modules.find((m) => m.id === session.moduleId);
                    return (
                      <li key={session.id}>
                        <button
                          type="button"
                          onClick={() => onSelectSession(session.id)}
                          aria-current={isActive ? 'step' : undefined}
                          className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition-colors duration-150 ${
                            isActive ? 'text-white' : 'text-[#1C1B19] hover:bg-[#FAF7F2]'
                          }`}
                          style={
                            isActive ? { backgroundColor: 'var(--app-primary)' } : undefined
                          }
                        >
                          <span
                            className={`mt-0.5 font-mono text-xs font-semibold tabular-nums ${
                              isActive ? 'text-white/85' : ''
                            }`}
                            style={!isActive ? { color: 'var(--app-primary)' } : undefined}
                          >
                            {String(session.number).padStart(2, '0')}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p
                              className={`text-[11px] font-medium ${
                                isActive ? 'text-white/75' : 'text-[#6A635A]'
                              }`}
                            >
                              {mod?.code}
                            </p>
                            <p className="mt-0.5 text-sm font-semibold leading-snug">
                              {session.title}
                            </p>
                            <p
                              className={`mt-1 line-clamp-1 text-xs ${
                                isActive ? 'text-white/80' : 'text-[#5E5850]'
                              }`}
                            >
                              {session.spiritFocus}
                            </p>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </aside>

          {/* Right Detail Stage */}
          <article className="lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-[#DFD5C8] bg-white">
              {/* Session Header */}
              <div className="border-b border-[#EAE2D6] px-6 py-5 sm:px-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#0E5A5A] tabular-nums">
                    {activeModule.code} · Sesión{' '}
                    {String(activeSession.number).padStart(2, '0')} ·{' '}
                    {activeSession.spiritFocus}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {isEditMode && (
                      <button
                        type="button"
                        onClick={() =>
                          setEditorTarget({ type: 'session', sessionId: activeSession.id })
                        }
                        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#C84B31] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#A63B24]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Editar sesión y multimedia
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={!prevSession}
                      onClick={() => prevSession && handleJumpSession(prevSession)}
                      className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-[#DCD2C5] px-2.5 py-1.5 text-xs font-medium text-[#2B2825] transition-colors duration-150 hover:border-[#0E5A5A] disabled:opacity-40"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      Anterior
                    </button>
                    <button
                      type="button"
                      disabled={!nextSession}
                      onClick={() => nextSession && handleJumpSession(nextSession)}
                      className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-[#DCD2C5] px-2.5 py-1.5 text-xs font-medium text-[#2B2825] transition-colors duration-150 hover:border-[#0E5A5A] disabled:opacity-40"
                    >
                      Siguiente
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#1C1B19] sm:text-3xl">
                  {activeSession.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#C84B31]">
                  {activeSession.subtitle}
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#4F4A44]">
                  {activeSession.summary}
                </p>
              </div>

              {/* Interactive Visual Switcher Stage */}
              <div className="border-b border-[#EAE2D6] bg-[#F7F3EC] px-6 py-5 sm:px-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div
                    role="tablist"
                    aria-label="Recursos visuales de la sesión"
                    className="flex flex-wrap items-center gap-2"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={visualMode === 'infographic'}
                      onClick={() => setVisualMode('infographic')}
                      className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                        visualMode === 'infographic'
                          ? 'border-[#0E5A5A] bg-[#0E5A5A] text-white'
                          : 'border-[#D7CEC2] bg-white text-[#3F3B36] hover:border-[#0E5A5A]'
                      }`}
                    >
                      <ImageIcon className="h-3.5 w-3.5" />
                      Infografía de Sesión
                    </button>

                    <button
                      type="button"
                      role="tab"
                      aria-selected={visualMode === 'illustration'}
                      onClick={() => setVisualMode('illustration')}
                      className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                        visualMode === 'illustration'
                          ? 'border-[#0E5A5A] bg-[#0E5A5A] text-white'
                          : 'border-[#D7CEC2] bg-white text-[#3F3B36] hover:border-[#0E5A5A]'
                      }`}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Ilustración Creativa
                    </button>

                    {activeSession.secondaryInfographic && (
                      <button
                        type="button"
                        role="tab"
                        aria-selected={visualMode === 'secondary'}
                        onClick={() => setVisualMode('secondary')}
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                          visualMode === 'secondary'
                            ? 'border-[#0E5A5A] bg-[#0E5A5A] text-white'
                            : 'border-[#D7CEC2] bg-white text-[#3F3B36] hover:border-[#0E5A5A]'
                        }`}
                      >
                        <ImageIcon className="h-3.5 w-3.5" />
                        Guía Complementaria
                      </button>
                    )}

                    {videoEmbed && videoEmbed.src && (
                      <button
                        type="button"
                        role="tab"
                        aria-selected={visualMode === 'video'}
                        onClick={() => setVisualMode('video')}
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                          visualMode === 'video'
                            ? 'border-[#C84B31] bg-[#C84B31] text-white'
                            : 'border-[#D7CEC2] bg-white text-[#3F3B36] hover:border-[#C84B31]'
                        }`}
                      >
                        <PlayCircle className="h-3.5 w-3.5" />
                        Video
                      </button>
                    )}
                  </div>

                  {visualMode !== 'video' && (
                    <button
                      type="button"
                      onClick={() => {
                        const imgSrc =
                          visualMode === 'illustration'
                            ? activeSession.illustration
                            : visualMode === 'secondary' && activeSession.secondaryInfographic
                              ? activeSession.secondaryInfographic
                              : activeSession.infographic;
                        const imgTitle =
                          visualMode === 'illustration'
                            ? `${activeSession.title} — Ilustración`
                            : visualMode === 'secondary' && activeSession.secondaryInfographicTitle
                              ? activeSession.secondaryInfographicTitle
                              : activeSession.infographicTitle;
                        onOpenLightbox(
                          imgSrc,
                          imgTitle,
                          `Sesión ${activeSession.number} · ${activeModule.code}`,
                        );
                      }}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-[#D7CEC2] bg-white px-3 py-1.5 text-xs font-medium text-[#1C1B19] hover:border-[#0E5A5A] hover:text-[#0E5A5A]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      Ver en grande
                    </button>
                  )}
                </div>

                <div className="mt-4 overflow-hidden rounded-xl border border-[#DFD5C8] bg-white">
                  {visualMode === 'video' && videoEmbed && videoEmbed.src ? (
                    <div>
                      {videoEmbed.kind === 'direct' ? (
                        <video
                          controls
                          preload="metadata"
                          className="aspect-video w-full bg-black"
                          src={videoEmbed.src}
                        >
                          Tu navegador no soporta reproducción de video HTML5.
                        </video>
                      ) : (
                        <iframe
                          src={videoEmbed.src}
                          title={activeSession.videoTitle || activeSession.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="aspect-video w-full border-0"
                        />
                      )}
                      {activeSession.videoTitle && (
                        <p className="border-t border-[#EFE8DD] px-4 py-2.5 text-xs text-[#5E5850]">
                          {activeSession.videoTitle}
                        </p>
                      )}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        const imgSrc =
                          visualMode === 'illustration'
                            ? activeSession.illustration
                            : visualMode === 'secondary' && activeSession.secondaryInfographic
                              ? activeSession.secondaryInfographic
                              : activeSession.infographic;
                        const imgTitle =
                          visualMode === 'illustration'
                            ? `${activeSession.title} — Ilustración`
                            : visualMode === 'secondary' && activeSession.secondaryInfographicTitle
                              ? activeSession.secondaryInfographicTitle
                              : activeSession.infographicTitle;
                        onOpenLightbox(
                          imgSrc,
                          imgTitle,
                          `Sesión ${activeSession.number} · ${activeModule.code}`,
                        );
                      }}
                      className="group block w-full text-left"
                    >
                      <div className="flex max-h-[420px] items-center justify-center overflow-hidden bg-[#FAF7F2]">
                        <img
                          src={sanitizeMediaUrl(
                            visualMode === 'illustration'
                              ? activeSession.illustration
                              : visualMode === 'secondary' && activeSession.secondaryInfographic
                                ? activeSession.secondaryInfographic
                                : activeSession.infographic,
                          )}
                          alt={
                            visualMode === 'illustration'
                              ? activeSession.illustrationCaption
                              : visualMode === 'secondary' && activeSession.secondaryInfographicTitle
                                ? activeSession.secondaryInfographicTitle
                                : activeSession.infographicTitle
                          }
                          referrerPolicy="no-referrer"
                          className="max-h-[420px] w-full object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-2 border-t border-[#EFE8DD] bg-white px-4 py-2.5 text-xs text-[#5E5850]">
                        <span>
                          {visualMode === 'illustration'
                            ? activeSession.illustrationCaption
                            : visualMode === 'secondary' && activeSession.secondaryInfographicTitle
                              ? activeSession.secondaryInfographicTitle
                              : activeSession.infographicTitle}
                        </span>
                        <span className="shrink-0 font-medium text-[#0E5A5A]">
                          Clic para ampliar
                        </span>
                      </div>
                    </button>
                  )}
                </div>
              </div>

              {/* Extra Multimedia Gallery (added via Edit Mode) */}
              {validExtraMedia.length > 0 && (
                <div className="border-b border-[#EAE2D6] bg-white px-6 py-5 sm:px-8">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0E5A5A]">
                    Multimedia Adicional de la Sesión
                  </p>
                  <div className="mt-3 grid gap-4 sm:grid-cols-2">
                    {validExtraMedia.map((media) => {
                      const safeUrl = sanitizeMediaUrl(media.url);
                      const vid =
                        media.type === 'video' ? getEmbedVideoUrl(safeUrl) : null;
                      return (
                        <div
                          key={media.id}
                          className="overflow-hidden rounded-xl border border-[#DFD5C8] bg-[#FAF7F2]"
                        >
                          {media.type === 'image' && (
                            <button
                              type="button"
                              onClick={() =>
                                onOpenLightbox(safeUrl, media.title, media.caption)
                              }
                              className="block w-full text-left"
                            >
                              <img
                                src={safeUrl}
                                alt={media.title}
                                referrerPolicy="no-referrer"
                                className="h-44 w-full object-cover"
                              />
                            </button>
                          )}

                          {media.type === 'video' && vid && (
                            vid.kind === 'direct' ? (
                              <video controls src={vid.src} className="aspect-video w-full bg-black" />
                            ) : (
                              <iframe
                                src={vid.src}
                                title={media.title}
                                allowFullScreen
                                className="aspect-video w-full border-0"
                              />
                            )
                          )}

                          {media.type === 'audio' && (
                            <div className="p-4">
                              <audio controls src={safeUrl} className="w-full" />
                            </div>
                          )}

                          {media.type === 'pdf' && (
                            <div className="flex items-center justify-between gap-2 p-4">
                              <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#1C1B19]">
                                <FileText className="h-4 w-4 text-[#C84B31]" />
                                {media.title}
                              </span>
                              <a
                                href={safeUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="rounded-md bg-[#0E5A5A] px-2.5 py-1 text-xs font-semibold text-white"
                              >
                                Abrir PDF
                              </a>
                            </div>
                          )}

                          <div className="border-t border-[#E3DACF] bg-white px-3.5 py-2">
                            <p className="text-xs font-semibold text-[#1C1B19]">
                              {media.title}
                            </p>
                            {media.caption && (
                              <p className="text-[11px] text-[#5E5850]">
                                {media.caption}
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Concepts & Dynamics */}
              <div className="space-y-6 px-6 py-6 sm:px-8">
                <div className="grid gap-6 md:grid-cols-2">
                  {activeSession.concepts.map((concept) => (
                    <div
                      key={concept.title}
                      className="border-t border-[#EAE2D6] pt-4"
                    >
                      <h4 className="text-base font-bold text-[#1C1B19]">
                        {concept.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#524E48]">
                        {concept.description}
                      </p>
                      {concept.items && (
                        <ul className="mt-3 space-y-1.5 text-sm text-[#35312D]">
                          {concept.items.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0E5A5A]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>

                {/* Dynamic Practice */}
                <div className="rounded-xl border border-[#DFD5C8] bg-[#FAF7F2] p-5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C84B31]">
                    Dinámica Vivencial de la Sesión
                  </p>
                  {activeSession.dynamics.map((dyn) => (
                    <div key={dyn.name} className="mt-2">
                      <h4 className="text-base font-bold text-[#1C1B19]">{dyn.name}</h4>
                      <p className="mt-1 text-sm text-[#524E48]">{dyn.purpose}</p>
                      <ol className="mt-3 space-y-1.5 text-sm text-[#2B2825]">
                        {dyn.steps.map((step, idx) => (
                          <li key={step} className="flex items-start gap-2.5">
                            <span className="mt-0.5 font-mono text-xs font-semibold text-[#0E5A5A] tabular-nums">
                              {String(idx + 1).padStart(2, '0')}.
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>

                {/* Anchor Quote & PDF Link */}
                <div className="flex flex-col justify-between gap-4 border-t border-[#EAE2D6] pt-5 sm:flex-row sm:items-center">
                  <blockquote className="text-sm italic leading-relaxed text-[#4F4A44]">
                    &ldquo;{activeSession.quote}&rdquo;
                  </blockquote>

                  {activeSession.pdfUrl && sanitizeMediaUrl(activeSession.pdfUrl) && (
                    <a
                      href={sanitizeMediaUrl(activeSession.pdfUrl)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-[#0E5A5A] px-3.5 py-2 text-xs font-semibold text-[#0E5A5A] transition-colors duration-150 hover:bg-[#0E5A5A] hover:text-white"
                    >
                      <Download className="h-3.5 w-3.5" />
                      {activeSession.pdfLabel ?? 'Material PDF'}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
