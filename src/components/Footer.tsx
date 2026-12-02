import { Download, Pencil } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { BUILTIN_PAGES } from './Navbar';

export default function Footer() {
  const {
    content,
    isEditMode,
    isOwnerUnlocked,
    setOwnerPromptOpen,
    setDownloadModalOpen,
    setEditorTarget,
    navigateToPage,
  } = useSiteContent();

  return (
    <footer
      className="border-t border-[#E3DACF] py-10 pb-20"
      style={{ backgroundColor: 'var(--app-bg)', color: 'var(--app-text)' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <p className="font-display text-base font-bold">{content.footer.title}</p>
              {isEditMode && (
                <button
                  type="button"
                  onClick={() => setEditorTarget({ type: 'footer' })}
                  aria-label="Editar pie de página"
                  className="inline-flex h-6 w-6 items-center justify-center rounded border border-[#D4C9BA] bg-white text-[#1C1B19] hover:opacity-80"
                >
                  <Pencil className="h-3 w-3" />
                </button>
              )}
            </div>
            <p className="mt-1 text-xs opacity-75">{content.footer.subtitle}</p>
          </div>

          <nav
            aria-label="Pie de página"
            className="flex flex-wrap items-center gap-5 text-xs font-medium opacity-85"
          >
            {BUILTIN_PAGES.map((page) => (
              <button
                key={page.id}
                type="button"
                onClick={() => navigateToPage(page.id)}
                className="hover:underline"
              >
                {page.label}
              </button>
            ))}
            {content.customPages.map((page) => (
              <button
                key={page.id}
                type="button"
                onClick={() => navigateToPage(page.id)}
                className="font-semibold hover:underline"
                style={{ color: 'var(--app-primary)' }}
              >
                {page.navLabel}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E3DACF] pt-5 text-xs opacity-85">
          <p
            className="font-medium select-none"
            onDoubleClick={() => {
              if (!isOwnerUnlocked) setOwnerPromptOpen(true);
            }}
          >
            {content.footer.copyright}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setDownloadModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4C9BA] bg-white px-3 py-1.5 text-xs font-semibold text-[#1C1B19] hover:border-[#0E5A5A]"
            >
              <Download className="h-3.5 w-3.5 text-[#0E5A5A]" />
              Descargar HTML y CSS
            </button>
            <p className="font-mono text-[11px] uppercase tracking-wider">
              EFCI Guatemala
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
