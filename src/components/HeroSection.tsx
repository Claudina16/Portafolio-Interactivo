import { ArrowRight, BookOpen, Pencil } from 'lucide-react';
import { sanitizeMediaUrl, useSiteContent } from '../context/SiteContentContext';

interface HeroSectionProps {
  onSelectModuleAndNavigate: (moduleId: number) => void;
}

export default function HeroSection({ onSelectModuleAndNavigate }: HeroSectionProps) {
  const { content, isEditMode, setEditorTarget, navigateToPage } = useSiteContent();
  const { hero, modules } = content;
  const heroImg = sanitizeMediaUrl(hero.imageUrl);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-[#E3DACF] pt-10 pb-14 sm:pt-14 sm:pb-20"
      style={{ backgroundColor: 'var(--app-bg)', color: 'var(--app-text)' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {isEditMode && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#D4C9BA] bg-white px-4 py-2.5">
            <span className="text-xs font-medium text-[#524E48]">
              Sección Portada: edita título, descripción, imagen o cifras clave
            </span>
            <button
              type="button"
              onClick={() => setEditorTarget({ type: 'hero' })}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90"
              style={{ backgroundColor: 'var(--app-primary)' }}
            >
              <Pencil className="h-3.5 w-3.5" />
              Editar portada y números
            </button>
          </div>
        )}

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p
              className="font-mono text-xs font-medium uppercase tracking-wider"
              style={{ color: 'var(--app-primary)' }}
            >
              {hero.eyebrow}
            </p>

            <h1 className="mt-4 text-[clamp(2.25rem,4.3vw,3.75rem)] font-bold leading-[1.06] tracking-tight">
              {hero.title}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed opacity-80 sm:text-lg">
              {hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => navigateToPage('sesiones')}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-transform duration-150 hover:opacity-95 active:scale-[0.98]"
                style={{ backgroundColor: 'var(--app-primary)' }}
              >
                {hero.primaryCtaLabel}
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => navigateToPage('laboratorio')}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-[#D4C9BA] bg-white px-5 py-3 text-sm font-semibold text-[#1C1B19] transition-colors duration-150 hover:opacity-90"
              >
                <BookOpen className="h-4 w-4" style={{ color: 'var(--app-accent)' }} />
                {hero.secondaryCtaLabel}
              </button>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-[#E3DACF] pt-7 sm:grid-cols-4">
              {hero.metrics.map((item) => (
                <div key={item.id}>
                  <dt className="font-mono text-2xl font-semibold tabular-nums">
                    {item.value}
                  </dt>
                  <dd className="mt-1 text-xs leading-snug opacity-75">
                    {item.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-2xl border border-[#DFD5C8] bg-white p-2.5 shadow-sm">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#EFE8DD]">
                {heroImg && (
                  <img
                    src={heroImg}
                    alt={hero.imageCaption || hero.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 px-2 pt-3 pb-1 text-xs text-[#5E5850]">
                <span>{hero.imageCaption}</span>
                <span
                  className="font-mono text-[11px] uppercase tracking-wider"
                  style={{ color: 'var(--app-primary)' }}
                >
                  {hero.imageTag}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="mt-12 border-t border-[#E3DACF] pt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider opacity-75">
              Ir directo a un módulo:
            </span>
            <div className="flex flex-wrap gap-2">
              {modules.map((mod) => (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onSelectModuleAndNavigate(mod.id)}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-[#DDD3C6] bg-white px-3 py-1.5 text-xs font-medium text-[#2B2825] transition-colors duration-150 hover:border-[#1C1B19]"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: mod.accentHex }}
                  />
                  <span>{mod.code}:</span>
                  <span className="font-semibold">{mod.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
