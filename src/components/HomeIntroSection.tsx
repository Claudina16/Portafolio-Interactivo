import { Pencil } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

export default function HomeIntroSection() {
  const { content, isEditMode, setEditorTarget } = useSiteContent();
  const { intro } = content;

  return (
    <section
      aria-label="Introducción al diplomado"
      className="border-b border-[#E3DACF] bg-white py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#EAE2D6] bg-[#FAF7F2] p-6 sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-3xl">
            <p
              className="font-mono text-xs font-medium uppercase tracking-wider"
              style={{ color: 'var(--app-accent)' }}
            >
              {intro.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1C1B19] sm:text-3xl">
              {intro.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4F4A44]">
              {intro.body}
            </p>
          </div>

          {isEditMode && (
            <button
              type="button"
              onClick={() => setEditorTarget({ type: 'intro' })}
              className="inline-flex items-center gap-1.5 self-start whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold text-white hover:opacity-90 lg:self-center"
              style={{ backgroundColor: 'var(--app-primary)' }}
            >
              <Pencil className="h-3.5 w-3.5" />
              Editar introducción
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
