import { useEffect, useState, type ChangeEvent } from 'react';
import { Plus, Trash2, Upload, X } from 'lucide-react';
import {
  readFileAsDataUrl,
  useSiteContent,
} from '../../context/SiteContentContext';
import {
  BODY_FONT_OPTIONS,
  HEADING_FONT_OPTIONS,
  THEME_PRESETS,
  type ConceptBlock,
  type CustomPage,
  type HeroMetric,
  type MediaAttachment,
  type ModuleItem,
  type PartnerLogo,
  type SessionDynamic,
  type SessionItem,
  type ThemeConfig,
} from '../../data/diplomadoData';

export default function EditSectionModal() {
  const {
    content,
    editorTarget,
    setEditorTarget,
    updateTheme,
    updateBrand,
    updatePartnerLogos,
    updateHero,
    updateIntro,
    updateAcknowledgment,
    updateProgramMap,
    updateSession,
    addSession,
    deleteSession,
    updateFooter,
    addCustomPage,
  } = useSiteContent();

  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Theme state
  const [themeDraft, setThemeDraft] = useState<ThemeConfig>(content.theme);

  // Brand & Logos state
  const [brandName, setBrandName] = useState(content.brand.name);
  const [brandLogoUrl, setBrandLogoUrl] = useState(content.brand.logoUrl);
  const [brandCtaLabel, setBrandCtaLabel] = useState(content.brand.ctaLabel);
  const [partnersTitle, setPartnersTitle] = useState(content.partnerLogosTitle);
  const [partnerLogos, setPartnerLogos] = useState<PartnerLogo[]>(content.partnerLogos);

  // Hero state
  const [heroDraft, setHeroDraft] = useState(content.hero);

  // Intro & Acknowledgment state
  const [introDraft, setIntroDraft] = useState(content.intro);
  const [ackDraft, setAckDraft] = useState(content.acknowledgment);

  // Program map & modules state
  const [programMapDraft, setProgramMapDraft] = useState(content.programMap);
  const [modulesDraft, setModulesDraft] = useState<ModuleItem[]>(content.modules);

  // Session draft
  const [sessionDraft, setSessionDraft] = useState<SessionItem>(content.sessions[0]);

  // Footer draft
  const [footerDraft, setFooterDraft] = useState(content.footer);

  // New page draft
  const [newPageNav, setNewPageNav] = useState('');
  const [newPageEyebrow, setNewPageEyebrow] = useState('Página adicional · EFCI');
  const [newPageTitle, setNewPageTitle] = useState('');
  const [newPageSubtitle, setNewPageSubtitle] = useState('');
  const [newPageCover, setNewPageCover] = useState('');

  useEffect(() => {
    setErrorMsg(null);
    if (!editorTarget) return;

    if (editorTarget.type === 'theme') {
      setThemeDraft(content.theme);
    } else if (editorTarget.type === 'brand-logos') {
      setBrandName(content.brand.name);
      setBrandLogoUrl(content.brand.logoUrl);
      setBrandCtaLabel(content.brand.ctaLabel);
      setPartnersTitle(content.partnerLogosTitle);
      setPartnerLogos(content.partnerLogos);
    } else if (editorTarget.type === 'hero') {
      setHeroDraft(content.hero);
    } else if (editorTarget.type === 'intro') {
      setIntroDraft(content.intro);
    } else if (editorTarget.type === 'acknowledgment') {
      setAckDraft(content.acknowledgment);
    } else if (editorTarget.type === 'program-map') {
      setProgramMapDraft(content.programMap);
      setModulesDraft(content.modules);
    } else if (editorTarget.type === 'session') {
      const found =
        content.sessions.find((s) => s.id === editorTarget.sessionId) ??
        content.sessions[0];
      setSessionDraft(found);
    } else if (editorTarget.type === 'new-session') {
      const nextNum =
        content.sessions.reduce((max, s) => Math.max(max, s.number), 0) + 1;
      setSessionDraft({
        id: `sesion-${Date.now()}`,
        number: nextNum,
        moduleId: content.modules[0]?.id ?? 1,
        title: `Nueva Sesión ${nextNum}`,
        subtitle: 'Subtítulo o enfoque práctico de la sesión',
        spiritFocus: 'Aprendizaje creativo',
        summary: 'Describe aquí los objetivos, contexto y aprendizajes clave de esta sesión.',
        quote: 'Frase inspiradora o idea fuerza de cierre.',
        illustration:
          content.modules[0]?.illustration ??
          '/src/assets/images/modulo_pensamiento_creativo_1796183235375.jpg',
        illustrationCaption: 'Ilustración representativa de la sesión',
        infographic: '/assets/aistudio/Ruta_Formativa_EFCI___ndice_General_44f2bdde.png',
        infographicTitle: `Material visual · Sesión ${nextNum}`,
        concepts: [
          {
            title: 'Concepto clave',
            description: 'Explicación breve del concepto trabajado.',
            items: ['Elemento 1', 'Elemento 2'],
          },
        ],
        dynamics: [
          {
            name: 'Dinámica vivencial',
            purpose: 'Propósito práctico de la actividad grupal.',
            steps: ['Paso 1 de facilitación', 'Paso 2 de cierre'],
          },
        ],
        extraMedia: [],
      });
    } else if (editorTarget.type === 'footer') {
      setFooterDraft(content.footer);
    } else if (editorTarget.type === 'new-page') {
      setNewPageNav('');
      setNewPageEyebrow('Sección adicional · EFCI Guatemala');
      setNewPageTitle('');
      setNewPageSubtitle('');
      setNewPageCover('');
    }
  }, [editorTarget, content]);

  if (!editorTarget) return null;

  const handleUpload = async (
    e: ChangeEvent<HTMLInputElement>,
    onResult: (dataUrl: string) => void,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setErrorMsg(null);
      const url = await readFileAsDataUrl(file);
      onResult(url);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error al leer el archivo.');
    }
    e.target.value = '';
  };

  const close = () => setEditorTarget(null);

  const modalTitle =
    editorTarget.type === 'theme'
      ? 'Personalizar Tipografía y Paleta de Colores'
      : editorTarget.type === 'brand-logos'
        ? 'Editar Marca y Logos Institucionales'
        : editorTarget.type === 'hero'
          ? 'Editar Portada, Textos y Números Clave'
          : editorTarget.type === 'intro'
            ? 'Editar Introducción del Diplomado'
            : editorTarget.type === 'acknowledgment'
              ? 'Editar Agradecimiento e Imágenes de Alianzas'
              : editorTarget.type === 'program-map'
                ? 'Editar Ruta Formativa y Módulos'
                : editorTarget.type === 'session'
                  ? `Editar Sesión ${String(sessionDraft.number).padStart(2, '0')}`
                  : editorTarget.type === 'new-session'
                    ? 'Agregar Nueva Sesión al Diplomado'
                    : editorTarget.type === 'footer'
                      ? 'Editar Pie de Página y Copyright'
                      : 'Crear Nueva Página';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={modalTitle}
      onClick={close}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#DFD5C8] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#EAE2D6] bg-[#FAF7F2] px-6 py-4">
          <h2 className="font-display text-lg font-bold text-[#1C1B19]">
            {modalTitle}
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label="Cerrar editor"
            className="rounded-lg border border-[#D7CEC2] bg-white p-1.5 text-[#3F3B36] hover:border-[#0E5A5A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="clean-scroll flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {errorMsg && (
            <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-900">
              {errorMsg}
            </div>
          )}

          {/* THEME: FONTS & COLORS */}
          {editorTarget.type === 'theme' && (
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#1C1B19]">
                    Combinaciones Rápidas (Estilos Completos)
                  </h3>
                  <button
                    type="button"
                    onClick={() => setThemeDraft(THEME_PRESETS[0].theme)}
                    className="text-xs font-semibold text-[#0E5A5A] hover:underline"
                  >
                    Restablecer estilo original
                  </button>
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {THEME_PRESETS.map((preset) => {
                    const isSelected =
                      themeDraft.primaryColor.toLowerCase() ===
                        preset.theme.primaryColor.toLowerCase() &&
                      themeDraft.headingFont === preset.theme.headingFont;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setThemeDraft(preset.theme)}
                        className={`flex items-center justify-between gap-3 rounded-xl border p-3 text-left transition-colors ${
                          isSelected
                            ? 'border-[#0E5A5A] bg-[#FAF7F2] ring-1 ring-[#0E5A5A]'
                            : 'border-[#E3DACF] bg-white hover:border-[#B8ACA0]'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-[#1C1B19]">
                            {preset.name}
                          </p>
                          <p
                            className="mt-1 text-sm font-semibold"
                            style={{
                              fontFamily: preset.theme.headingFont,
                              color: preset.theme.primaryColor,
                            }}
                          >
                            Ejemplo de título
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span
                            className="h-5 w-5 rounded-full border border-black/10"
                            style={{ backgroundColor: preset.theme.primaryColor }}
                          />
                          <span
                            className="h-5 w-5 rounded-full border border-black/10"
                            style={{ backgroundColor: preset.theme.accentColor }}
                          />
                          <span
                            className="h-5 w-5 rounded-full border border-black/15"
                            style={{ backgroundColor: preset.theme.backgroundColor }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-4 rounded-xl border border-[#EAE2D6] bg-[#FAF7F2] p-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#5E5850]">
                    Tipo de fuente para Títulos
                  </label>
                  <select
                    value={themeDraft.headingFont}
                    onChange={(e) =>
                      setThemeDraft({ ...themeDraft, headingFont: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-lg border border-[#D7CEC2] bg-white px-3 py-2 text-sm"
                  >
                    {HEADING_FONT_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.cssValue}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5E5850]">
                    Tipo de fuente para Textos
                  </label>
                  <select
                    value={themeDraft.bodyFont}
                    onChange={(e) =>
                      setThemeDraft({ ...themeDraft, bodyFont: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-lg border border-[#D7CEC2] bg-white px-3 py-2 text-sm"
                  >
                    {BODY_FONT_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.cssValue}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-4 rounded-xl border border-[#EAE2D6] bg-[#FAF7F2] p-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#5E5850]">
                    Color Primario (Botones y Enlaces Activos)
                  </label>
                  <div className="mt-1.5 flex items-center gap-2">
                    <input
                      type="color"
                      value={themeDraft.primaryColor}
                      onChange={(e) =>
                        setThemeDraft({ ...themeDraft, primaryColor: e.target.value })
                      }
                      className="h-9 w-12 cursor-pointer rounded border border-[#D7CEC2] bg-white p-0.5"
                    />
                    <input
                      type="text"
                      value={themeDraft.primaryColor}
                      onChange={(e) =>
                        setThemeDraft({ ...themeDraft, primaryColor: e.target.value })
                      }
                      className="flex-1 rounded-lg border border-[#D7CEC2] bg-white px-3 py-1.5 font-mono text-xs uppercase"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5E5850]">
                    Color de Acento (Etiquetas y Destacados)
                  </label>
                  <div className="mt-1.5 flex items-center gap-2">
                    <input
                      type="color"
                      value={themeDraft.accentColor}
                      onChange={(e) =>
                        setThemeDraft({ ...themeDraft, accentColor: e.target.value })
                      }
                      className="h-9 w-12 cursor-pointer rounded border border-[#D7CEC2] bg-white p-0.5"
                    />
                    <input
                      type="text"
                      value={themeDraft.accentColor}
                      onChange={(e) =>
                        setThemeDraft({ ...themeDraft, accentColor: e.target.value })
                      }
                      className="flex-1 rounded-lg border border-[#D7CEC2] bg-white px-3 py-1.5 font-mono text-xs uppercase"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5E5850]">
                    Color de Fondo Principal
                  </label>
                  <div className="mt-1.5 flex items-center gap-2">
                    <input
                      type="color"
                      value={themeDraft.backgroundColor}
                      onChange={(e) =>
                        setThemeDraft({
                          ...themeDraft,
                          backgroundColor: e.target.value,
                        })
                      }
                      className="h-9 w-12 cursor-pointer rounded border border-[#D7CEC2] bg-white p-0.5"
                    />
                    <input
                      type="text"
                      value={themeDraft.backgroundColor}
                      onChange={(e) =>
                        setThemeDraft({
                          ...themeDraft,
                          backgroundColor: e.target.value,
                        })
                      }
                      className="flex-1 rounded-lg border border-[#D7CEC2] bg-white px-3 py-1.5 font-mono text-xs uppercase"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5E5850]">
                    Color de Texto Principal
                  </label>
                  <div className="mt-1.5 flex items-center gap-2">
                    <input
                      type="color"
                      value={themeDraft.textColor}
                      onChange={(e) =>
                        setThemeDraft({ ...themeDraft, textColor: e.target.value })
                      }
                      className="h-9 w-12 cursor-pointer rounded border border-[#D7CEC2] bg-white p-0.5"
                    />
                    <input
                      type="text"
                      value={themeDraft.textColor}
                      onChange={(e) =>
                        setThemeDraft({ ...themeDraft, textColor: e.target.value })
                      }
                      className="flex-1 rounded-lg border border-[#D7CEC2] bg-white px-3 py-1.5 font-mono text-xs uppercase"
                    />
                  </div>
                </div>
              </div>

              {/* Live preview */}
              <div
                className="rounded-xl border border-[#DFD5C8] p-5"
                style={{
                  backgroundColor: themeDraft.backgroundColor,
                  color: themeDraft.textColor,
                  fontFamily: themeDraft.bodyFont,
                }}
              >
                <p
                  className="font-mono text-xs font-semibold uppercase tracking-wider"
                  style={{ color: themeDraft.accentColor }}
                >
                  Vista previa en vivo
                </p>
                <h4
                  className="mt-1 text-2xl font-bold"
                  style={{ fontFamily: themeDraft.headingFont }}
                >
                  Facilitadoras de la Creatividad e Innovación
                </h4>
                <p className="mt-2 text-sm opacity-85">
                  Así lucirán los encabezados, párrafos y botones con la combinación seleccionada.
                </p>
                <span
                  className="mt-3 inline-block rounded-lg px-4 py-2 text-xs font-semibold text-white"
                  style={{ backgroundColor: themeDraft.primaryColor }}
                >
                  Botón de acción principal
                </span>
              </div>
            </div>
          )}

          {/* BRAND & LOGOS */}
          {editorTarget.type === 'brand-logos' && (
            <div className="space-y-6">
              <div className="rounded-xl border border-[#EAE2D6] bg-[#FAF7F2] p-4 space-y-4">
                <h3 className="text-sm font-bold text-[#1C1B19]">
                  Logo y Nombre en Barra Superior
                </h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#5E5850]">
                      Nombre visible de marca
                    </label>
                    <input
                      type="text"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#D7CEC2] bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5E5850]">
                      Botón principal derecho
                    </label>
                    <input
                      type="text"
                      value={brandCtaLabel}
                      onChange={(e) => setBrandCtaLabel(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#D7CEC2] bg-white px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-end gap-3">
                  <div className="min-w-[200px] flex-1">
                    <label className="block text-xs font-semibold text-[#5E5850]">
                      URL del logo principal (opcional)
                    </label>
                    <input
                      type="text"
                      value={brandLogoUrl}
                      onChange={(e) => setBrandLogoUrl(e.target.value)}
                      placeholder="Deja vacío para usar ícono estándar o sube imagen"
                      className="mt-1 w-full rounded-lg border border-[#D7CEC2] bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#0E5A5A] bg-white px-3 py-2 text-xs font-semibold text-[#0E5A5A] hover:bg-[#0E5A5A] hover:text-white">
                    <Upload className="h-3.5 w-3.5" />
                    Subir logo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleUpload(e, setBrandLogoUrl)}
                      className="hidden"
                    />
                  </label>
                  {brandLogoUrl && (
                    <button
                      type="button"
                      onClick={() => setBrandLogoUrl('')}
                      className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600"
                    >
                      Quitar
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#1C1B19]">
                    Logos de Instituciones y Aliados
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      setPartnerLogos((prev) => [
                        ...prev,
                        {
                          id: `logo-${Date.now()}`,
                          name: 'Institución Aliada',
                          imageUrl: '',
                          role: 'Aliado formativo',
                        },
                      ])
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0E5A5A] px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Agregar logo
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5E5850]">
                    Título de la franja de logos
                  </label>
                  <input
                    type="text"
                    value={partnersTitle}
                    onChange={(e) => setPartnersTitle(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm"
                  />
                </div>

                {partnerLogos.map((logo, idx) => (
                  <div
                    key={logo.id}
                    className="rounded-xl border border-[#EAE2D6] bg-[#FAF7F2] p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#0E5A5A]">
                        Logo {idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setPartnerLogos((prev) => prev.filter((l) => l.id !== logo.id))
                        }
                        className="rounded border border-red-200 p-1 text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        value={logo.name}
                        onChange={(e) =>
                          setPartnerLogos((prev) =>
                            prev.map((l) =>
                              l.id === logo.id ? { ...l, name: e.target.value } : l,
                            ),
                          )
                        }
                        placeholder="Nombre de institución"
                        className="rounded-lg border border-[#D7CEC2] bg-white px-3 py-2 text-sm"
                      />
                      <input
                        type="text"
                        value={logo.role ?? ''}
                        onChange={(e) =>
                          setPartnerLogos((prev) =>
                            prev.map((l) =>
                              l.id === logo.id ? { ...l, role: e.target.value } : l,
                            ),
                          )
                        }
                        placeholder="Rol (ej. Co-organizador)"
                        className="rounded-lg border border-[#D7CEC2] bg-white px-3 py-2 text-sm"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="text"
                        value={logo.imageUrl}
                        onChange={(e) =>
                          setPartnerLogos((prev) =>
                            prev.map((l) =>
                              l.id === logo.id ? { ...l, imageUrl: e.target.value } : l,
                            ),
                          )
                        }
                        placeholder="URL de imagen del logo"
                        className="min-w-[180px] flex-1 rounded-lg border border-[#D7CEC2] bg-white px-3 py-2 text-sm"
                      />
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#0E5A5A] bg-white px-3 py-2 text-xs font-semibold text-[#0E5A5A]">
                        <Upload className="h-3.5 w-3.5" />
                        Subir imagen
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) =>
                            handleUpload(e, (url) =>
                              setPartnerLogos((prev) =>
                                prev.map((l) =>
                                  l.id === logo.id ? { ...l, imageUrl: url } : l,
                                ),
                              ),
                            )
                          }
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* HERO & METRICS */}
          {editorTarget.type === 'hero' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#5E5850]">
                  Antetítulo (Eyebrow)
                </label>
                <input
                  type="text"
                  value={heroDraft.eyebrow}
                  onChange={(e) => setHeroDraft({ ...heroDraft, eyebrow: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5E5850]">
                  Título principal (H1)
                </label>
                <input
                  type="text"
                  value={heroDraft.title}
                  onChange={(e) => setHeroDraft({ ...heroDraft, title: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 font-display text-lg font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5E5850]">
                  Descripción introductoria
                </label>
                <textarea
                  rows={3}
                  value={heroDraft.description}
                  onChange={(e) =>
                    setHeroDraft({ ...heroDraft, description: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#5E5850]">
                    Texto botón primario
                  </label>
                  <input
                    type="text"
                    value={heroDraft.primaryCtaLabel}
                    onChange={(e) =>
                      setHeroDraft({ ...heroDraft, primaryCtaLabel: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5E5850]">
                    Texto botón secundario
                  </label>
                  <input
                    type="text"
                    value={heroDraft.secondaryCtaLabel}
                    onChange={(e) =>
                      setHeroDraft({ ...heroDraft, secondaryCtaLabel: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="rounded-xl border border-[#EAE2D6] bg-[#FAF7F2] p-4 space-y-3">
                <div className="flex flex-wrap items-end gap-3">
                  <div className="min-w-[200px] flex-1">
                    <label className="block text-xs font-semibold text-[#5E5850]">
                      Imagen principal de portada
                    </label>
                    <input
                      type="text"
                      value={heroDraft.imageUrl}
                      onChange={(e) =>
                        setHeroDraft({ ...heroDraft, imageUrl: e.target.value })
                      }
                      className="mt-1 w-full rounded-lg border border-[#D7CEC2] bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#0E5A5A] bg-white px-3 py-2 text-xs font-semibold text-[#0E5A5A]">
                    <Upload className="h-3.5 w-3.5" />
                    Cambiar imagen
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleUpload(e, (url) =>
                          setHeroDraft((prev) => ({ ...prev, imageUrl: url })),
                        )
                      }
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    value={heroDraft.imageCaption}
                    onChange={(e) =>
                      setHeroDraft({ ...heroDraft, imageCaption: e.target.value })
                    }
                    placeholder="Pie de ilustración"
                    className="rounded-lg border border-[#D7CEC2] bg-white px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={heroDraft.imageTag}
                    onChange={(e) =>
                      setHeroDraft({ ...heroDraft, imageTag: e.target.value })
                    }
                    placeholder="Etiqueta derecha (ej. Módulos 01 — 05)"
                    className="rounded-lg border border-[#D7CEC2] bg-white px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="rounded-xl border border-[#EAE2D6] bg-[#FAF7F2] p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#1C1B19]">
                    Números / Métricas del Diplomado
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      setHeroDraft((prev) => ({
                        ...prev,
                        metrics: [
                          ...prev.metrics,
                          {
                            id: `met-${Date.now()}`,
                            value: '00',
                            label: 'Nuevo indicador',
                          },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0E5A5A] px-2.5 py-1 text-xs font-semibold text-white"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Agregar cifra
                  </button>
                </div>

                {heroDraft.metrics.map((m: HeroMetric, idx: number) => (
                  <div key={m.id} className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={m.value}
                      onChange={(e) => {
                        const next = [...heroDraft.metrics];
                        next[idx] = { ...m, value: e.target.value };
                        setHeroDraft({ ...heroDraft, metrics: next });
                      }}
                      placeholder="Número"
                      className="w-24 rounded-lg border border-[#D7CEC2] bg-white px-2.5 py-1.5 font-mono text-sm font-bold"
                    />
                    <input
                      type="text"
                      value={m.label}
                      onChange={(e) => {
                        const next = [...heroDraft.metrics];
                        next[idx] = { ...m, label: e.target.value };
                        setHeroDraft({ ...heroDraft, metrics: next });
                      }}
                      placeholder="Descripción"
                      className="flex-1 rounded-lg border border-[#D7CEC2] bg-white px-2.5 py-1.5 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setHeroDraft((prev) => ({
                          ...prev,
                          metrics: prev.metrics.filter((item) => item.id !== m.id),
                        }))
                      }
                      className="rounded border border-red-200 p-1.5 text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PROGRAM MAP & MODULES */}
          {editorTarget.type === 'program-map' && (
            <div className="space-y-5">
              <div className="grid gap-3">
                <input
                  type="text"
                  value={programMapDraft.eyebrow}
                  onChange={(e) =>
                    setProgramMapDraft({ ...programMapDraft, eyebrow: e.target.value })
                  }
                  placeholder="Antetítulo"
                  className="rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  value={programMapDraft.title}
                  onChange={(e) =>
                    setProgramMapDraft({ ...programMapDraft, title: e.target.value })
                  }
                  placeholder="Título de sección"
                  className="rounded-lg border border-[#D7CEC2] px-3 py-2 text-base font-bold"
                />
                <textarea
                  rows={2}
                  value={programMapDraft.description}
                  onChange={(e) =>
                    setProgramMapDraft({
                      ...programMapDraft,
                      description: e.target.value,
                    })
                  }
                  className="rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm"
                />
              </div>

              <div className="space-y-3 border-t border-[#EAE2D6] pt-4">
                <h3 className="text-sm font-bold text-[#1C1B19]">
                  Módulos Curriculares
                </h3>
                {modulesDraft.map((mod, idx) => (
                  <div
                    key={mod.id}
                    className="rounded-xl border border-[#EAE2D6] bg-[#FAF7F2] p-4 space-y-2.5"
                  >
                    <div className="grid gap-2 sm:grid-cols-3">
                      <input
                        type="text"
                        value={mod.code}
                        onChange={(e) => {
                          const next = [...modulesDraft];
                          next[idx] = { ...mod, code: e.target.value };
                          setModulesDraft(next);
                        }}
                        className="rounded-lg border border-[#D7CEC2] bg-white px-2.5 py-1.5 font-mono text-xs"
                      />
                      <input
                        type="text"
                        value={mod.title}
                        onChange={(e) => {
                          const next = [...modulesDraft];
                          next[idx] = { ...mod, title: e.target.value };
                          setModulesDraft(next);
                        }}
                        className="sm:col-span-2 rounded-lg border border-[#D7CEC2] bg-white px-2.5 py-1.5 text-sm font-bold"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={mod.description}
                      onChange={(e) => {
                        const next = [...modulesDraft];
                        next[idx] = { ...mod, description: e.target.value };
                        setModulesDraft(next);
                      }}
                      className="w-full rounded-lg border border-[#D7CEC2] bg-white px-2.5 py-1.5 text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SESSION OR NEW SESSION */}
          {(editorTarget.type === 'session' || editorTarget.type === 'new-session') && (
            <div className="space-y-5">
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-[#5E5850]">
                    Número de sesión
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={sessionDraft.number}
                    onChange={(e) =>
                      setSessionDraft({
                        ...sessionDraft,
                        number: Math.max(1, Number(e.target.value) || 1),
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 font-mono text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#5E5850]">
                    Módulo asignado
                  </label>
                  <select
                    value={sessionDraft.moduleId}
                    onChange={(e) =>
                      setSessionDraft({
                        ...sessionDraft,
                        moduleId: Number(e.target.value),
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-[#D7CEC2] bg-white px-3 py-2 text-sm"
                  >
                    {content.modules.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.code}: {m.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#5E5850]">
                    Título de la sesión
                  </label>
                  <input
                    type="text"
                    value={sessionDraft.title}
                    onChange={(e) =>
                      setSessionDraft({ ...sessionDraft, title: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5E5850]">
                    Enfoque creativo / Etiqueta
                  </label>
                  <input
                    type="text"
                    value={sessionDraft.spiritFocus}
                    onChange={(e) =>
                      setSessionDraft({ ...sessionDraft, spiritFocus: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5E5850]">
                  Subtítulo
                </label>
                <input
                  type="text"
                  value={sessionDraft.subtitle}
                  onChange={(e) =>
                    setSessionDraft({ ...sessionDraft, subtitle: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5E5850]">
                  Resumen de aprendizaje
                </label>
                <textarea
                  rows={3}
                  value={sessionDraft.summary}
                  onChange={(e) =>
                    setSessionDraft({ ...sessionDraft, summary: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5E5850]">
                  Frase / Cita destacada
                </label>
                <input
                  type="text"
                  value={sessionDraft.quote}
                  onChange={(e) =>
                    setSessionDraft({ ...sessionDraft, quote: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm italic"
                />
              </div>

              {/* Principal images & video */}
              <div className="rounded-xl border border-[#EAE2D6] bg-[#FAF7F2] p-4 space-y-3">
                <h3 className="text-sm font-bold text-[#1C1B19]">
                  Recursos Visuales Principales y Video
                </h3>

                <div className="flex flex-wrap items-end gap-2">
                  <div className="min-w-[200px] flex-1">
                    <label className="block text-xs font-semibold text-[#5E5850]">
                      Infografía principal (URL o subir imagen)
                    </label>
                    <input
                      type="text"
                      value={sessionDraft.infographic}
                      onChange={(e) =>
                        setSessionDraft({ ...sessionDraft, infographic: e.target.value })
                      }
                      className="mt-1 w-full rounded-lg border border-[#D7CEC2] bg-white px-3 py-1.5 text-xs"
                    />
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#0E5A5A] bg-white px-3 py-1.5 text-xs font-semibold text-[#0E5A5A]">
                    <Upload className="h-3.5 w-3.5" />
                    Subir
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleUpload(e, (url) =>
                          setSessionDraft((prev) => ({ ...prev, infographic: url })),
                        )
                      }
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="flex flex-wrap items-end gap-2">
                  <div className="min-w-[200px] flex-1">
                    <label className="block text-xs font-semibold text-[#5E5850]">
                      Ilustración creativa (URL o subir imagen)
                    </label>
                    <input
                      type="text"
                      value={sessionDraft.illustration}
                      onChange={(e) =>
                        setSessionDraft({ ...sessionDraft, illustration: e.target.value })
                      }
                      className="mt-1 w-full rounded-lg border border-[#D7CEC2] bg-white px-3 py-1.5 text-xs"
                    />
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#0E5A5A] bg-white px-3 py-1.5 text-xs font-semibold text-[#0E5A5A]">
                    <Upload className="h-3.5 w-3.5" />
                    Subir
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleUpload(e, (url) =>
                          setSessionDraft((prev) => ({ ...prev, illustration: url })),
                        )
                      }
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#5E5850]">
                      Video (URL MP4, YouTube o Vimeo)
                    </label>
                    <input
                      type="text"
                      value={sessionDraft.videoUrl ?? ''}
                      onChange={(e) =>
                        setSessionDraft({ ...sessionDraft, videoUrl: e.target.value })
                      }
                      placeholder="https://youtube.com/... o .mp4"
                      className="mt-1 w-full rounded-lg border border-[#D7CEC2] bg-white px-3 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5E5850]">
                      Material PDF descargable (URL)
                    </label>
                    <input
                      type="text"
                      value={sessionDraft.pdfUrl ?? ''}
                      onChange={(e) =>
                        setSessionDraft({ ...sessionDraft, pdfUrl: e.target.value })
                      }
                      placeholder="https://... o /assets/..."
                      className="mt-1 w-full rounded-lg border border-[#D7CEC2] bg-white px-3 py-1.5 text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* Extra multimedia gallery */}
              <div className="rounded-xl border border-[#EAE2D6] bg-[#FAF7F2] p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#1C1B19]">
                    Contenido Multimedia Adicional (Fotos, Videos, Audios, PDFs)
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      setSessionDraft((prev) => ({
                        ...prev,
                        extraMedia: [
                          ...(prev.extraMedia ?? []),
                          {
                            id: `media-${Date.now()}`,
                            type: 'image',
                            title: 'Nuevo recurso multimedia',
                            url: '',
                            caption: '',
                          },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0E5A5A] px-2.5 py-1 text-xs font-semibold text-white"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Agregar multimedia
                  </button>
                </div>

                {(sessionDraft.extraMedia ?? []).map((item: MediaAttachment, idx: number) => (
                  <div
                    key={item.id}
                    className="rounded-lg border border-[#D7CEC2] bg-white p-3 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <select
                        value={item.type}
                        onChange={(e) => {
                          const next = [...(sessionDraft.extraMedia ?? [])];
                          next[idx] = {
                            ...item,
                            type: e.target.value as MediaAttachment['type'],
                          };
                          setSessionDraft({ ...sessionDraft, extraMedia: next });
                        }}
                        className="rounded border border-[#D7CEC2] px-2 py-1 text-xs font-semibold"
                      >
                        <option value="image">Imagen / Foto</option>
                        <option value="video">Video (MP4/YouTube/Vimeo)</option>
                        <option value="audio">Audio / Cápsula</option>
                        <option value="pdf">Documento PDF</option>
                      </select>

                      <button
                        type="button"
                        onClick={() =>
                          setSessionDraft((prev) => ({
                            ...prev,
                            extraMedia: (prev.extraMedia ?? []).filter(
                              (m) => m.id !== item.id,
                            ),
                          }))
                        }
                        className="rounded border border-red-200 p-1 text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => {
                        const next = [...(sessionDraft.extraMedia ?? [])];
                        next[idx] = { ...item, title: e.target.value };
                        setSessionDraft({ ...sessionDraft, extraMedia: next });
                      }}
                      placeholder="Título del recurso"
                      className="w-full rounded border border-[#D7CEC2] px-2.5 py-1.5 text-xs font-semibold"
                    />

                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="text"
                        value={item.url}
                        onChange={(e) => {
                          const next = [...(sessionDraft.extraMedia ?? [])];
                          next[idx] = { ...item, url: e.target.value };
                          setSessionDraft({ ...sessionDraft, extraMedia: next });
                        }}
                        placeholder="URL o sube archivo"
                        className="min-w-[160px] flex-1 rounded border border-[#D7CEC2] px-2.5 py-1.5 text-xs"
                      />
                      <label className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#0E5A5A] px-2.5 py-1.5 text-xs font-semibold text-[#0E5A5A]">
                        <Upload className="h-3 w-3" />
                        Subir
                        <input
                          type="file"
                          accept={
                            item.type === 'image'
                              ? 'image/*'
                              : item.type === 'video'
                                ? 'video/*'
                                : item.type === 'audio'
                                  ? 'audio/*'
                                  : 'application/pdf'
                          }
                          onChange={(e) =>
                            handleUpload(e, (url) => {
                              const next = [...(sessionDraft.extraMedia ?? [])];
                              next[idx] = { ...item, url };
                              setSessionDraft({ ...sessionDraft, extraMedia: next });
                            })
                          }
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                ))}
              </div>

              {/* Concepts */}
              <div className="rounded-xl border border-[#EAE2D6] bg-[#FAF7F2] p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#1C1B19]">Conceptos Clave</h3>
                  <button
                    type="button"
                    onClick={() =>
                      setSessionDraft((prev) => ({
                        ...prev,
                        concepts: [
                          ...prev.concepts,
                          { title: 'Nuevo concepto', description: '', items: [] },
                        ],
                      }))
                    }
                    className="text-xs font-semibold text-[#0E5A5A] hover:underline"
                  >
                    + Agregar bloque
                  </button>
                </div>

                {sessionDraft.concepts.map((c: ConceptBlock, idx: number) => (
                  <div
                    key={`${c.title}-${idx}`}
                    className="rounded-lg border border-[#D7CEC2] bg-white p-3 space-y-2"
                  >
                    <input
                      type="text"
                      value={c.title}
                      onChange={(e) => {
                        const next = [...sessionDraft.concepts];
                        next[idx] = { ...c, title: e.target.value };
                        setSessionDraft({ ...sessionDraft, concepts: next });
                      }}
                      className="w-full rounded border border-[#D7CEC2] px-2.5 py-1.5 text-xs font-bold"
                    />
                    <textarea
                      rows={2}
                      value={c.description}
                      onChange={(e) => {
                        const next = [...sessionDraft.concepts];
                        next[idx] = { ...c, description: e.target.value };
                        setSessionDraft({ ...sessionDraft, concepts: next });
                      }}
                      className="w-full rounded border border-[#D7CEC2] px-2.5 py-1.5 text-xs"
                    />
                    <textarea
                      rows={2}
                      value={(c.items ?? []).join('\n')}
                      onChange={(e) => {
                        const next = [...sessionDraft.concepts];
                        next[idx] = {
                          ...c,
                          items: e.target.value.split('\n').filter((x) => x.trim() !== ''),
                        };
                        setSessionDraft({ ...sessionDraft, concepts: next });
                      }}
                      placeholder="Puntos clave (uno por línea)"
                      className="w-full rounded border border-[#D7CEC2] px-2.5 py-1.5 text-xs"
                    />
                  </div>
                ))}
              </div>

              {/* Dynamics */}
              <div className="rounded-xl border border-[#EAE2D6] bg-[#FAF7F2] p-4 space-y-3">
                <h3 className="text-sm font-bold text-[#1C1B19]">Dinámica Vivencial</h3>
                {sessionDraft.dynamics.map((dyn: SessionDynamic, idx: number) => (
                  <div
                    key={`${dyn.name}-${idx}`}
                    className="rounded-lg border border-[#D7CEC2] bg-white p-3 space-y-2"
                  >
                    <input
                      type="text"
                      value={dyn.name}
                      onChange={(e) => {
                        const next = [...sessionDraft.dynamics];
                        next[idx] = { ...dyn, name: e.target.value };
                        setSessionDraft({ ...sessionDraft, dynamics: next });
                      }}
                      placeholder="Nombre de la dinámica"
                      className="w-full rounded border border-[#D7CEC2] px-2.5 py-1.5 text-xs font-bold"
                    />
                    <input
                      type="text"
                      value={dyn.purpose}
                      onChange={(e) => {
                        const next = [...sessionDraft.dynamics];
                        next[idx] = { ...dyn, purpose: e.target.value };
                        setSessionDraft({ ...sessionDraft, dynamics: next });
                      }}
                      placeholder="Propósito"
                      className="w-full rounded border border-[#D7CEC2] px-2.5 py-1.5 text-xs"
                    />
                    <textarea
                      rows={2}
                      value={dyn.steps.join('\n')}
                      onChange={(e) => {
                        const next = [...sessionDraft.dynamics];
                        next[idx] = {
                          ...dyn,
                          steps: e.target.value.split('\n').filter((x) => x.trim() !== ''),
                        };
                        setSessionDraft({ ...sessionDraft, dynamics: next });
                      }}
                      placeholder="Pasos (uno por línea)"
                      className="w-full rounded border border-[#D7CEC2] px-2.5 py-1.5 text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* INTRO */}
          {editorTarget.type === 'intro' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#5E5850]">
                  Antetítulo
                </label>
                <input
                  type="text"
                  value={introDraft.eyebrow}
                  onChange={(e) =>
                    setIntroDraft({ ...introDraft, eyebrow: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5E5850]">
                  Título de introducción
                </label>
                <input
                  type="text"
                  value={introDraft.title}
                  onChange={(e) =>
                    setIntroDraft({ ...introDraft, title: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 font-display text-base font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5E5850]">
                  Mensaje breve y amigable sobre el diplomado
                </label>
                <textarea
                  rows={4}
                  value={introDraft.body}
                  onChange={(e) =>
                    setIntroDraft({ ...introDraft, body: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm leading-relaxed"
                />
              </div>
            </div>
          )}

          {/* ACKNOWLEDGMENT */}
          {editorTarget.type === 'acknowledgment' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#5E5850]">
                  Antetítulo
                </label>
                <input
                  type="text"
                  value={ackDraft.eyebrow}
                  onChange={(e) =>
                    setAckDraft({ ...ackDraft, eyebrow: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5E5850]">
                  Título del agradecimiento
                </label>
                <input
                  type="text"
                  value={ackDraft.title}
                  onChange={(e) =>
                    setAckDraft({ ...ackDraft, title: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 font-display text-base font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5E5850]">
                  Mensaje de agradecimiento institucional y alianzas
                </label>
                <textarea
                  rows={4}
                  value={ackDraft.message}
                  onChange={(e) =>
                    setAckDraft({ ...ackDraft, message: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm leading-relaxed"
                />
              </div>

              <div className="rounded-xl border border-[#EAE2D6] bg-[#FAF7F2] p-4 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#5E5850]">
                  Imagen principal de alianzas
                </h3>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={ackDraft.primaryImageUrl}
                    onChange={(e) =>
                      setAckDraft({ ...ackDraft, primaryImageUrl: e.target.value })
                    }
                    placeholder="URL o ruta local"
                    className="min-w-[180px] flex-1 rounded-lg border border-[#D7CEC2] bg-white px-3 py-1.5 text-xs"
                  />
                  <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#0E5A5A] bg-white px-3 py-1.5 text-xs font-semibold text-[#0E5A5A]">
                    <Upload className="h-3.5 w-3.5" />
                    Subir imagen
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleUpload(e, (url) =>
                          setAckDraft((prev) => ({ ...prev, primaryImageUrl: url })),
                        )
                      }
                      className="hidden"
                    />
                  </label>
                </div>
                <input
                  type="text"
                  value={ackDraft.primaryImageCaption}
                  onChange={(e) =>
                    setAckDraft({ ...ackDraft, primaryImageCaption: e.target.value })
                  }
                  placeholder="Pie de foto principal"
                  className="w-full rounded-lg border border-[#D7CEC2] bg-white px-3 py-1.5 text-xs"
                />
              </div>

              <div className="rounded-xl border border-[#EAE2D6] bg-[#FAF7F2] p-4 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#5E5850]">
                  Imagen secundaria de colaboración
                </h3>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={ackDraft.secondaryImageUrl}
                    onChange={(e) =>
                      setAckDraft({ ...ackDraft, secondaryImageUrl: e.target.value })
                    }
                    placeholder="URL o ruta local"
                    className="min-w-[180px] flex-1 rounded-lg border border-[#D7CEC2] bg-white px-3 py-1.5 text-xs"
                  />
                  <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#0E5A5A] bg-white px-3 py-1.5 text-xs font-semibold text-[#0E5A5A]">
                    <Upload className="h-3.5 w-3.5" />
                    Subir imagen
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleUpload(e, (url) =>
                          setAckDraft((prev) => ({ ...prev, secondaryImageUrl: url })),
                        )
                      }
                      className="hidden"
                    />
                  </label>
                </div>
                <input
                  type="text"
                  value={ackDraft.secondaryImageCaption}
                  onChange={(e) =>
                    setAckDraft({ ...ackDraft, secondaryImageCaption: e.target.value })
                  }
                  placeholder="Pie de foto secundario"
                  className="w-full rounded-lg border border-[#D7CEC2] bg-white px-3 py-1.5 text-xs"
                />
              </div>
            </div>
          )}

          {/* FOOTER */}
          {editorTarget.type === 'footer' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#5E5850]">
                  Título institucional en pie de página
                </label>
                <input
                  type="text"
                  value={footerDraft.title}
                  onChange={(e) =>
                    setFooterDraft({ ...footerDraft, title: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5E5850]">
                  Subtítulo / Créditos
                </label>
                <input
                  type="text"
                  value={footerDraft.subtitle}
                  onChange={(e) =>
                    setFooterDraft({ ...footerDraft, subtitle: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5E5850]">
                  Texto de derechos / Copyright
                </label>
                <input
                  type="text"
                  value={footerDraft.copyright}
                  onChange={(e) =>
                    setFooterDraft({ ...footerDraft, copyright: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm"
                />
              </div>
            </div>
          )}

          {/* NEW CUSTOM PAGE */}
          {editorTarget.type === 'new-page' && (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#5E5850]">
                    Nombre corto en el menú superior
                  </label>
                  <input
                    type="text"
                    value={newPageNav}
                    onChange={(e) => setNewPageNav(e.target.value)}
                    placeholder="Ej. Galería / Testimonios"
                    className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5E5850]">
                    Antetítulo
                  </label>
                  <input
                    type="text"
                    value={newPageEyebrow}
                    onChange={(e) => setNewPageEyebrow(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5E5850]">
                  Título de la nueva página
                </label>
                <input
                  type="text"
                  value={newPageTitle}
                  onChange={(e) => setNewPageTitle(e.target.value)}
                  placeholder="Ej. Memoria Fotográfica y Testimonios 2026"
                  className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 font-display text-lg font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5E5850]">
                  Descripción introductoria
                </label>
                <textarea
                  rows={2}
                  value={newPageSubtitle}
                  onChange={(e) => setNewPageSubtitle(e.target.value)}
                  placeholder="Comparte historias, videos, fotos, cifras o guías adicionales."
                  className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm"
                />
              </div>

              <div className="flex flex-wrap items-end gap-3">
                <div className="min-w-[200px] flex-1">
                  <label className="block text-xs font-semibold text-[#5E5850]">
                    Imagen de portada (opcional)
                  </label>
                  <input
                    type="text"
                    value={newPageCover}
                    onChange={(e) => setNewPageCover(e.target.value)}
                    placeholder="https://... o sube desde tu equipo"
                    className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm"
                  />
                </div>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#0E5A5A] bg-[#FAF7F2] px-3 py-2 text-xs font-semibold text-[#0E5A5A]">
                  <Upload className="h-3.5 w-3.5" />
                  Subir portada
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleUpload(e, setNewPageCover)}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE2D6] bg-[#FAF7F2] px-6 py-4">
          {editorTarget.type === 'session' && content.sessions.length > 1 ? (
            <button
              type="button"
              onClick={() => {
                deleteSession(sessionDraft.id);
                close();
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Eliminar sesión
            </button>
          ) : (
            <span className="text-xs text-[#6A635A]">
              Los cambios se guardan inmediatamente al confirmar.
            </span>
          )}

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={close}
              className="rounded-lg border border-[#D4C9BA] bg-white px-4 py-2 text-xs font-semibold text-[#1C1B19]"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={() => {
                if (editorTarget.type === 'theme') {
                  updateTheme(themeDraft);
                } else if (editorTarget.type === 'brand-logos') {
                  updateBrand({
                    name: brandName.trim() || 'EFCI Guatemala',
                    logoUrl: brandLogoUrl,
                    ctaLabel: brandCtaLabel.trim() || 'Módulos y Sesiones',
                  });
                  updatePartnerLogos(partnersTitle, partnerLogos);
                } else if (editorTarget.type === 'hero') {
                  updateHero(heroDraft);
                } else if (editorTarget.type === 'intro') {
                  updateIntro(introDraft);
                } else if (editorTarget.type === 'acknowledgment') {
                  updateAcknowledgment(ackDraft);
                } else if (editorTarget.type === 'program-map') {
                  updateProgramMap(programMapDraft, modulesDraft);
                } else if (editorTarget.type === 'session') {
                  updateSession(sessionDraft);
                } else if (editorTarget.type === 'new-session') {
                  addSession(sessionDraft);
                } else if (editorTarget.type === 'footer') {
                  updateFooter(footerDraft);
                } else if (editorTarget.type === 'new-page') {
                  const title = newPageTitle.trim() || 'Nueva Página EFCI';
                  const navLabel = newPageNav.trim() || title.slice(0, 22);
                  const created: CustomPage = {
                    id: `page-${Date.now()}`,
                    slug: navLabel.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                    navLabel,
                    eyebrow: newPageEyebrow,
                    title,
                    subtitle: newPageSubtitle,
                    coverImageUrl: newPageCover,
                    blocks: [
                      {
                        id: `blk-${Date.now()}`,
                        type: 'text',
                        title: 'Contenido inicial',
                        body: 'Activa el Modo Edición para sumar texto, cifras, fotos, videos o PDFs en esta página.',
                        stats: [{ id: `st-${Date.now()}`, value: '2026', label: 'Edición' }],
                      },
                    ],
                  };
                  addCustomPage(created);
                }
                close();
              }}
              className="rounded-lg bg-[#0E5A5A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0B4747]"
            >
              {editorTarget.type === 'new-page'
                ? 'Crear y abrir página'
                : editorTarget.type === 'new-session'
                  ? 'Agregar sesión'
                  : 'Guardar cambios'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
