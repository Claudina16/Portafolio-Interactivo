import { useState } from 'react';
import { Maximize2, ArrowUpRight, Pencil } from 'lucide-react';
import { MASTER_VISUALS } from '../data/diplomadoData';
import { resolveAssetUrl, useSiteContent } from '../context/SiteContentContext';

interface ProgramMapSectionProps {
  onSelectModuleAndScroll: (moduleId: number) => void;
  onOpenLightbox: (src: string, title: string, subtitle?: string) => void;
}

export default function ProgramMapSection({
  onSelectModuleAndScroll,
  onOpenLightbox,
}: ProgramMapSectionProps) {
  const [activeVisual, setActiveVisual] = useState<'ruta' | 'mapa'>('ruta');
  const { content, isEditMode, setEditorTarget } = useSiteContent();

  const currentSrc =
    activeVisual === 'ruta' ? MASTER_VISUALS.rutaFormativa : MASTER_VISUALS.mindMap;
  const currentTitle =
    activeVisual === 'ruta'
      ? 'Ruta Formativa EFCI — Índice General de Aprendizaje'
      : 'Mapa Mental Integral del Diplomado EFCI Guatemala';

  return (
    <section
      id="ruta"
      className="border-b border-[#E3DACF] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#C84B31]">
              {content.programMap.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1C1B19] sm:text-4xl">
              {content.programMap.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#524E48]">
              {content.programMap.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start">
            {isEditMode && (
              <button
                type="button"
                onClick={() => setEditorTarget({ type: 'program-map' })}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0E5A5A] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0B4747]"
              >
                <Pencil className="h-3.5 w-3.5" />
                Editar módulos
              </button>
            )}

            <div
              role="tablist"
              aria-label="Vista panorámica del diplomado"
              className="inline-flex rounded-xl border border-[#DFD5C8] bg-[#FAF7F2] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeVisual === 'ruta'}
                onClick={() => setActiveVisual('ruta')}
                className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 ${
                  activeVisual === 'ruta'
                    ? 'bg-[#0E5A5A] text-white'
                    : 'text-[#524E48] hover:text-[#1C1B19]'
                }`}
              >
                Índice General EFCI
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeVisual === 'mapa'}
                onClick={() => setActiveVisual('mapa')}
                className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 ${
                  activeVisual === 'mapa'
                    ? 'bg-[#0E5A5A] text-white'
                    : 'text-[#524E48] hover:text-[#1C1B19]'
                }`}
              >
                Mapa Mental Global
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <div className="divide-y divide-[#E7DFD3] border-y border-[#E7DFD3]">
              {content.modules.map((mod) => {
                const modSessionNums = content.sessions
                  .filter((s) => s.moduleId === mod.id)
                  .map((s) => s.number);
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => onSelectModuleAndScroll(mod.id)}
                    className="group flex w-full items-start justify-between gap-4 rounded-lg px-2 py-4 text-left transition-colors duration-150 hover:bg-[#FAF7F2]/80"
                  >
                    <div className="flex min-w-0 items-start gap-4">
                      <div className="h-14 w-16 shrink-0 overflow-hidden rounded-lg border border-[#E3DACF] bg-[#EFE8DD]">
                        <img
                          src={resolveAssetUrl(mod.illustration)}
                          alt={mod.title}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#6A635A] tabular-nums">
                          {mod.code} · Sesiones{' '}
                          {modSessionNums.length > 0
                            ? modSessionNums.map((n) => String(n).padStart(2, '0')).join(', ')
                            : '—'}
                        </p>
                        <h3 className="mt-0.5 text-lg font-semibold text-[#1C1B19] group-hover:text-[#0E5A5A]">
                          {mod.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#524E48]">
                          {mod.description}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#7D756C] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0E5A5A]" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#DFD5C8] bg-[#FAF7F2] p-3">
              <div className="flex items-center justify-between gap-3 px-1 pb-2.5">
                <div>
                  <p className="text-sm font-semibold text-[#1C1B19]">{currentTitle}</p>
                  <p className="text-xs text-[#5E5850]">
                    Haz clic en la imagen para explorar cada detalle a pantalla completa
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox(
                      currentSrc,
                      currentTitle,
                      'Documento visual de referencia · EFCI Guatemala',
                    )
                  }
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-[#D4C9BA] bg-white px-3 py-1.5 text-xs font-medium text-[#1C1B19] hover:border-[#0E5A5A] hover:text-[#0E5A5A]"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  Ampliar
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenLightbox(
                    currentSrc,
                    currentTitle,
                    'Documento visual de referencia · EFCI Guatemala',
                  )
                }
                className="group relative block w-full overflow-hidden rounded-xl border border-[#E3DACF] bg-white text-left"
              >
                <img
                  src={resolveAssetUrl(currentSrc)}
                  alt={currentTitle}
                  referrerPolicy="no-referrer"
                  className="w-full object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
