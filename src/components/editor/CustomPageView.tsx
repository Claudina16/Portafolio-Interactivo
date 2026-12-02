import { useState, type ChangeEvent } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Download,
  FileText,
  Image as ImageIcon,
  ListChecks,
  Maximize2,
  Music,
  Plus,
  Trash2,
  Upload,
  Video,
} from 'lucide-react';
import {
  getEmbedVideoUrl,
  readFileAsDataUrl,
  sanitizeMediaUrl,
  useSiteContent,
} from '../../context/SiteContentContext';
import type { CustomPage, CustomPageBlock } from '../../data/diplomadoData';

interface CustomPageViewProps {
  page: CustomPage;
  onOpenLightbox: (src: string, title: string, subtitle?: string) => void;
}

export default function CustomPageView({
  page,
  onOpenLightbox,
}: CustomPageViewProps) {
  const {
    isEditMode,
    setActivePageId,
    updateCustomPage,
    deleteCustomPage,
  } = useSiteContent();

  const [uploadError, setUploadError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleCoverUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploadError(null);
      const url = await readFileAsDataUrl(file);
      updateCustomPage({ ...page, coverImageUrl: url });
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Error al subir imagen.');
    }
    e.target.value = '';
  };

  const addBlock = (type: CustomPageBlock['type']) => {
    const newBlock: CustomPageBlock =
      type === 'text'
        ? {
            id: `blk-${Date.now()}`,
            type: 'text',
            title: 'Nuevo apartado de contenido',
            body: 'Escribe aquí los conceptos, historias o resultados clave.',
            stats: [{ id: `st-${Date.now()}`, value: '100%', label: 'Indicador clave' }],
          }
        : type === 'media'
          ? {
              id: `blk-${Date.now()}`,
              type: 'media',
              title: 'Recurso multimedia',
              body: '',
              mediaType: 'image',
              mediaUrl: '',
              mediaCaption: 'Descripción del recurso visual o audiovisual',
            }
          : {
              id: `blk-${Date.now()}`,
              type: 'list',
              title: 'Puntos clave y acuerdos',
              body: 'Resumen estructurado para facilitar la lectura:',
              items: ['Primer punto importante', 'Segundo punto importante'],
            };

    updateCustomPage({ ...page, blocks: [...page.blocks, newBlock] });
  };

  const updateBlock = (blockId: string, patch: Partial<CustomPageBlock>) => {
    updateCustomPage({
      ...page,
      blocks: page.blocks.map((b) => (b.id === blockId ? { ...b, ...patch } : b)),
    });
  };

  const removeBlock = (blockId: string) => {
    updateCustomPage({
      ...page,
      blocks: page.blocks.filter((b) => b.id !== blockId),
    });
  };

  const moveBlock = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= page.blocks.length) return;
    const next = [...page.blocks];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    updateCustomPage({ ...page, blocks: next });
  };

  const handleBlockMediaUpload = async (
    blockId: string,
    e: ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploadError(null);
      const dataUrl = await readFileAsDataUrl(file);
      updateBlock(blockId, { mediaUrl: dataUrl });
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Error al cargar archivo.');
    }
    e.target.value = '';
  };

  const safeCover = sanitizeMediaUrl(page.coverImageUrl);

  return (
    <div className="min-h-[75vh] bg-[#FAF7F2] py-10 sm:py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setActivePageId('home')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#0E5A5A] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Volver al Diplomado Principal
          </button>

          {isEditMode && (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Eliminar esta página
            </button>
          )}
        </div>

        {uploadError && (
          <p className="mt-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-900">
            {uploadError}
          </p>
        )}

        {/* Header */}
        <div className="mt-6 rounded-2xl border border-[#DFD5C8] bg-white p-6 sm:p-10">
          {isEditMode ? (
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#5E5850]">
                    Nombre en menú superior
                  </label>
                  <input
                    type="text"
                    value={page.navLabel}
                    onChange={(e) => updateCustomPage({ ...page, navLabel: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5E5850]">
                    Antetítulo (Eyebrow)
                  </label>
                  <input
                    type="text"
                    value={page.eyebrow}
                    onChange={(e) => updateCustomPage({ ...page, eyebrow: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5E5850]">
                  Título de la página
                </label>
                <input
                  type="text"
                  value={page.title}
                  onChange={(e) => updateCustomPage({ ...page, title: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 font-display text-xl font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5E5850]">
                  Descripción / Subtítulo
                </label>
                <textarea
                  rows={2}
                  value={page.subtitle}
                  onChange={(e) => updateCustomPage({ ...page, subtitle: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm"
                />
              </div>

              <div className="flex flex-wrap items-end gap-3 border-t border-[#EAE2D6] pt-4">
                <div className="min-w-[220px] flex-1">
                  <label className="block text-xs font-semibold text-[#5E5850]">
                    Imagen de portada (URL o subir archivo)
                  </label>
                  <input
                    type="text"
                    value={page.coverImageUrl ?? ''}
                    onChange={(e) =>
                      updateCustomPage({ ...page, coverImageUrl: e.target.value })
                    }
                    placeholder="https://... o sube desde tu dispositivo"
                    className="mt-1 w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm"
                  />
                </div>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#0E5A5A] bg-[#FAF7F2] px-3.5 py-2 text-xs font-semibold text-[#0E5A5A] hover:bg-[#0E5A5A] hover:text-white">
                  <Upload className="h-3.5 w-3.5" />
                  Subir portada
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleCoverUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          ) : (
            <div>
              {page.eyebrow && (
                <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#C84B31]">
                  {page.eyebrow}
                </p>
              )}
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#1C1B19] sm:text-4xl">
                {page.title}
              </h1>
              {page.subtitle && (
                <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#524E48]">
                  {page.subtitle}
                </p>
              )}
            </div>
          )}

          {safeCover && (
            <div className="mt-6 overflow-hidden rounded-xl border border-[#EAE2D6] bg-[#FAF7F2]">
              <img
                src={safeCover}
                alt={page.title}
                referrerPolicy="no-referrer"
                className="max-h-[420px] w-full object-cover"
              />
            </div>
          )}
        </div>

        {/* Blocks */}
        <div className="mt-8 space-y-6">
          {page.blocks.map((block, index) => {
            const safeMedia = sanitizeMediaUrl(block.mediaUrl);
            const embed = block.mediaType === 'video' && safeMedia ? getEmbedVideoUrl(safeMedia) : null;

            return (
              <section
                key={block.id}
                className="rounded-2xl border border-[#DFD5C8] bg-white p-6 sm:p-8"
              >
                {isEditMode ? (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAE2D6] pb-3">
                      <span className="font-mono text-xs font-semibold uppercase text-[#0E5A5A]">
                        Bloque {index + 1} · {block.type}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => moveBlock(index, -1)}
                          disabled={index === 0}
                          aria-label="Subir bloque"
                          className="rounded border border-[#D7CEC2] p-1.5 text-[#3F3B36] disabled:opacity-35"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveBlock(index, 1)}
                          disabled={index === page.blocks.length - 1}
                          aria-label="Bajar bloque"
                          className="rounded border border-[#D7CEC2] p-1.5 text-[#3F3B36] disabled:opacity-35"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeBlock(block.id)}
                          aria-label="Eliminar bloque"
                          className="rounded border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <input
                      type="text"
                      value={block.title}
                      onChange={(e) => updateBlock(block.id, { title: e.target.value })}
                      placeholder="Título del bloque"
                      className="w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-base font-bold"
                    />

                    {block.type !== 'media' && (
                      <textarea
                        rows={3}
                        value={block.body}
                        onChange={(e) => updateBlock(block.id, { body: e.target.value })}
                        placeholder="Texto principal..."
                        className="w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm"
                      />
                    )}

                    {block.type === 'text' && (
                      <div className="rounded-xl bg-[#FAF7F2] p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-[#5E5850]">
                            Cifras / Números destacados
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateBlock(block.id, {
                                stats: [
                                  ...(block.stats ?? []),
                                  { id: `st-${Date.now()}`, value: '00', label: 'Dato' },
                                ],
                              })
                            }
                            className="text-xs font-semibold text-[#0E5A5A] hover:underline"
                          >
                            + Agregar número
                          </button>
                        </div>
                        {(block.stats ?? []).map((st, sIdx) => (
                          <div key={st.id} className="flex flex-wrap items-center gap-2">
                            <input
                              type="text"
                              value={st.value}
                              onChange={(e) => {
                                const nextStats = [...(block.stats ?? [])];
                                nextStats[sIdx] = { ...st, value: e.target.value };
                                updateBlock(block.id, { stats: nextStats });
                              }}
                              placeholder="Cifra (ej. 120)"
                              className="w-28 rounded-lg border border-[#D7CEC2] bg-white px-2.5 py-1.5 font-mono text-sm"
                            />
                            <input
                              type="text"
                              value={st.label}
                              onChange={(e) => {
                                const nextStats = [...(block.stats ?? [])];
                                nextStats[sIdx] = { ...st, label: e.target.value };
                                updateBlock(block.id, { stats: nextStats });
                              }}
                              placeholder="Etiqueta"
                              className="flex-1 rounded-lg border border-[#D7CEC2] bg-white px-2.5 py-1.5 text-sm"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                updateBlock(block.id, {
                                  stats: (block.stats ?? []).filter((x) => x.id !== st.id),
                                })
                              }
                              className="rounded border border-red-200 p-1.5 text-red-600"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {block.type === 'list' && (
                      <div className="space-y-2">
                        <label className="block text-xs font-semibold text-[#5E5850]">
                          Elementos de lista (uno por línea)
                        </label>
                        <textarea
                          rows={4}
                          value={(block.items ?? []).join('\n')}
                          onChange={(e) =>
                            updateBlock(block.id, {
                              items: e.target.value.split('\n'),
                            })
                          }
                          className="w-full rounded-lg border border-[#D7CEC2] px-3 py-2 text-sm"
                        />
                      </div>
                    )}

                    {block.type === 'media' && (
                      <div className="space-y-3 rounded-xl bg-[#FAF7F2] p-4">
                        <div className="flex flex-wrap gap-2">
                          {(['image', 'video', 'audio', 'pdf'] as const).map((mType) => (
                            <button
                              key={mType}
                              type="button"
                              onClick={() => updateBlock(block.id, { mediaType: mType })}
                              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold uppercase ${
                                block.mediaType === mType
                                  ? 'border-[#0E5A5A] bg-[#0E5A5A] text-white'
                                  : 'border-[#D7CEC2] bg-white text-[#3F3B36]'
                              }`}
                            >
                              {mType}
                            </button>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-end gap-3">
                          <div className="min-w-[220px] flex-1">
                            <label className="block text-xs font-semibold text-[#5E5850]">
                              URL del recurso (o YouTube/Vimeo para video)
                            </label>
                            <input
                              type="text"
                              value={block.mediaUrl ?? ''}
                              onChange={(e) =>
                                updateBlock(block.id, { mediaUrl: e.target.value })
                              }
                              placeholder="https://... o sube un archivo"
                              className="mt-1 w-full rounded-lg border border-[#D7CEC2] bg-white px-3 py-2 text-sm"
                            />
                          </div>
                          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#0E5A5A] bg-white px-3 py-2 text-xs font-semibold text-[#0E5A5A] hover:bg-[#0E5A5A] hover:text-white">
                            <Upload className="h-3.5 w-3.5" />
                            Subir archivo
                            <input
                              type="file"
                              accept={
                                block.mediaType === 'image'
                                  ? 'image/*'
                                  : block.mediaType === 'video'
                                    ? 'video/*'
                                    : block.mediaType === 'audio'
                                      ? 'audio/*'
                                      : 'application/pdf'
                              }
                              onChange={(e) => handleBlockMediaUpload(block.id, e)}
                              className="hidden"
                            />
                          </label>
                        </div>

                        <input
                          type="text"
                          value={block.mediaCaption ?? ''}
                          onChange={(e) =>
                            updateBlock(block.id, { mediaCaption: e.target.value })
                          }
                          placeholder="Pie de foto o descripción"
                          className="w-full rounded-lg border border-[#D7CEC2] bg-white px-3 py-2 text-sm"
                        />
                      </div>
                    )}
                  </div>
                ) : (
                  <div>
                    <h2 className="text-2xl font-bold text-[#1C1B19]">{block.title}</h2>
                    {block.body && (
                      <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-[#4F4A44]">
                        {block.body}
                      </p>
                    )}

                    {block.type === 'text' && block.stats && block.stats.length > 0 && (
                      <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[#EAE2D6] pt-5 sm:grid-cols-4">
                        {block.stats.map((st) => (
                          <div key={st.id}>
                            <dt className="font-mono text-2xl font-bold text-[#0E5A5A] tabular-nums">
                              {st.value}
                            </dt>
                            <dd className="mt-1 text-xs text-[#5E5850]">{st.label}</dd>
                          </div>
                        ))}
                      </dl>
                    )}

                    {block.type === 'list' && block.items && (
                      <ul className="mt-4 space-y-2 text-sm text-[#2B2825]">
                        {block.items
                          .map((i) => i.trim())
                          .filter(Boolean)
                          .map((item, idx) => (
                            <li key={`${item}-${idx}`} className="flex items-start gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0E5A5A]" />
                              <span>{item}</span>
                            </li>
                          ))}
                      </ul>
                    )}

                    {block.type === 'media' && safeMedia && (
                      <div className="mt-4 overflow-hidden rounded-xl border border-[#EAE2D6] bg-[#FAF7F2]">
                        {block.mediaType === 'image' && (
                          <button
                            type="button"
                            onClick={() =>
                              onOpenLightbox(safeMedia, block.title, block.mediaCaption)
                            }
                            className="group relative block w-full"
                          >
                            <img
                              src={safeMedia}
                              alt={block.mediaCaption || block.title}
                              referrerPolicy="no-referrer"
                              className="max-h-[460px] w-full object-contain"
                            />
                            <span className="inline-flex items-center gap-1 px-4 py-2 text-xs font-medium text-[#0E5A5A]">
                              <Maximize2 className="h-3.5 w-3.5" />
                              Ampliar imagen
                            </span>
                          </button>
                        )}

                        {block.mediaType === 'video' && embed && (
                          embed.kind === 'direct' ? (
                            <video
                              controls
                              src={embed.src}
                              className="aspect-video w-full bg-black"
                            />
                          ) : (
                            <iframe
                              src={embed.src}
                              title={block.title}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                              className="aspect-video w-full border-0"
                            />
                          )
                        )}

                        {block.mediaType === 'audio' && (
                          <div className="p-5">
                            <audio controls src={safeMedia} className="w-full" />
                          </div>
                        )}

                        {block.mediaType === 'pdf' && (
                          <div className="flex items-center justify-between gap-4 p-5">
                            <div className="flex items-center gap-3">
                              <FileText className="h-6 w-6 text-[#C84B31]" />
                              <span className="text-sm font-semibold text-[#1C1B19]">
                                {block.mediaCaption || 'Documento PDF adjunto'}
                              </span>
                            </div>
                            <a
                              href={safeMedia}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0E5A5A] px-3.5 py-2 text-xs font-semibold text-white"
                            >
                              <Download className="h-3.5 w-3.5" />
                              Abrir PDF
                            </a>
                          </div>
                        )}

                        {block.mediaCaption && block.mediaType !== 'pdf' && (
                          <p className="border-t border-[#EAE2D6] bg-white px-4 py-2.5 text-xs text-[#5E5850]">
                            {block.mediaCaption}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </section>
            );
          })}

          {isEditMode && (
            <div className="rounded-2xl border border-dashed border-[#B8ACA0] bg-white p-6 text-center">
              <p className="text-sm font-semibold text-[#1C1B19]">
                Agregar bloque de contenido a esta página
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => addBlock('text')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#0E5A5A] bg-[#FAF7F2] px-3.5 py-2 text-xs font-semibold text-[#0E5A5A] hover:bg-[#0E5A5A] hover:text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Texto y Cifras
                </button>
                <button
                  type="button"
                  onClick={() => addBlock('media')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#C84B31] bg-[#FAF7F2] px-3.5 py-2 text-xs font-semibold text-[#C84B31] hover:bg-[#C84B31] hover:text-white"
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  <Video className="h-3.5 w-3.5" />
                  <Music className="h-3.5 w-3.5" />
                  Multimedia (Foto, Video, Audio, PDF)
                </button>
                <button
                  type="button"
                  onClick={() => addBlock('list')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4C9BA] bg-[#FAF7F2] px-3.5 py-2 text-xs font-semibold text-[#1C1B19] hover:border-[#0E5A5A]"
                >
                  <ListChecks className="h-3.5 w-3.5" />
                  Lista de Puntos
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {confirmDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#DFD5C8] bg-white p-6">
            <h3 className="text-lg font-bold text-[#1C1B19]">
              ¿Eliminar la página &ldquo;{page.navLabel}&rdquo;?
            </h3>
            <p className="mt-2 text-sm text-[#524E48]">
              Esta acción quitará la página del menú de navegación y sus bloques.
            </p>
            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="rounded-lg border border-[#D4C9BA] px-4 py-2 text-xs font-semibold text-[#1C1B19]"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteCustomPage(page.id);
                  setConfirmDelete(false);
                }}
                className="rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700"
              >
                Eliminar página
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
