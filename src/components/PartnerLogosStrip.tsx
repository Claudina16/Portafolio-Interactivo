import { HeartHandshake, ImagePlus, Maximize2, Pencil } from 'lucide-react';
import { sanitizeMediaUrl, useSiteContent } from '../context/SiteContentContext';

interface PartnerLogosStripProps {
  onOpenLightbox?: (src: string, title: string, subtitle?: string) => void;
}

export default function PartnerLogosStrip({ onOpenLightbox }: PartnerLogosStripProps) {
  const { content, isEditMode, setEditorTarget } = useSiteContent();
  const { acknowledgment } = content;
  const logos = content.partnerLogos.filter((l) => sanitizeMediaUrl(l.imageUrl));
  const primaryImg = sanitizeMediaUrl(acknowledgment.primaryImageUrl);
  const secondaryImg = sanitizeMediaUrl(acknowledgment.secondaryImageUrl);

  return (
    <section
      aria-label="Agradecimiento al respaldo institucional y alianzas del programa"
      className="border-b border-[#E3DACF] bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Gratitude message + illustrations */}
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p
                className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider"
                style={{ color: 'var(--app-accent)' }}
              >
                <HeartHandshake className="h-4 w-4" />
                {acknowledgment.eyebrow}
              </p>

              {isEditMode && (
                <button
                  type="button"
                  onClick={() => setEditorTarget({ type: 'acknowledgment' })}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90"
                  style={{ backgroundColor: 'var(--app-primary)' }}
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Editar agradecimiento e imágenes
                </button>
              )}
            </div>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1C1B19] sm:text-3xl">
              {acknowledgment.title}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#4F4A44]">
              {acknowledgment.message}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {primaryImg && (
              <figure className="overflow-hidden rounded-2xl border border-[#DFD5C8] bg-[#FAF7F2] p-2">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox?.(
                      primaryImg,
                      acknowledgment.title,
                      acknowledgment.primaryImageCaption,
                    )
                  }
                  className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl text-left"
                >
                  <img
                    src={primaryImg}
                    alt={acknowledgment.primaryImageCaption || acknowledgment.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                  {onOpenLightbox && (
                    <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-md bg-black/60 px-2 py-1 text-[11px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3 w-3" />
                      Ampliar
                    </span>
                  )}
                </button>
                {acknowledgment.primaryImageCaption && (
                  <figcaption className="px-1.5 pt-2 pb-1 text-xs text-[#5E5850]">
                    {acknowledgment.primaryImageCaption}
                  </figcaption>
                )}
              </figure>
            )}

            {secondaryImg && (
              <figure className="overflow-hidden rounded-2xl border border-[#DFD5C8] bg-[#FAF7F2] p-2">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox?.(
                      secondaryImg,
                      acknowledgment.title,
                      acknowledgment.secondaryImageCaption,
                    )
                  }
                  className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl text-left"
                >
                  <img
                    src={secondaryImg}
                    alt={acknowledgment.secondaryImageCaption || acknowledgment.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                  {onOpenLightbox && (
                    <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-md bg-black/60 px-2 py-1 text-[11px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3 w-3" />
                      Ampliar
                    </span>
                  )}
                </button>
                {acknowledgment.secondaryImageCaption && (
                  <figcaption className="px-1.5 pt-2 pb-1 text-xs text-[#5E5850]">
                    {acknowledgment.secondaryImageCaption}
                  </figcaption>
                )}
              </figure>
            )}
          </div>
        </div>

        {/* Institutional logos bar (shown if logos exist OR in Edit Mode) */}
        {(logos.length > 0 || isEditMode) && (
          <div className="mt-10 border-t border-[#E7DFD3] pt-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#5E5850]">
                {content.partnerLogosTitle || 'Respaldo institucional y alianzas'}
              </p>

              {isEditMode && (
                <button
                  type="button"
                  onClick={() => setEditorTarget({ type: 'brand-logos' })}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-[#0E5A5A] bg-[#FAF7F2] px-3 py-1.5 text-xs font-semibold text-[#0E5A5A] hover:bg-[#0E5A5A] hover:text-white"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Gestionar logos y marca
                </button>
              )}
            </div>

            {logos.length === 0 ? (
              <div className="mt-4 flex flex-col items-center justify-center rounded-xl border border-dashed border-[#D4C9BA] bg-[#FAF7F2] px-4 py-5 text-center">
                <ImagePlus className="h-5 w-5 text-[#0E5A5A]" />
                <p className="mt-1.5 text-xs font-medium text-[#1C1B19]">
                  Puedes agregar aquí los logos de las instituciones aliadas cuando lo desees.
                </p>
              </div>
            ) : (
              <div className="mt-5 flex flex-wrap items-center gap-6 sm:gap-10">
                {logos.map((logo) => (
                  <div
                    key={logo.id}
                    className="flex items-center gap-3 rounded-xl border border-[#EFE8DD] bg-[#FAF7F2] px-4 py-2.5"
                  >
                    <img
                      src={sanitizeMediaUrl(logo.imageUrl)}
                      alt={logo.name}
                      referrerPolicy="no-referrer"
                      className="h-10 w-auto max-w-[140px] object-contain"
                    />
                    {logo.name && (
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#1C1B19]">{logo.name}</p>
                        {logo.role && (
                          <p className="text-[11px] text-[#5E5850]">{logo.role}</p>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
