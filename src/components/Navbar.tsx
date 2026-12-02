import { useState } from 'react';
import { Menu, X, Compass, Palette, Pencil, Plus } from 'lucide-react';
import { sanitizeMediaUrl, useSiteContent } from '../context/SiteContentContext';

export const BUILTIN_PAGES = [
  { id: 'home', label: 'Inicio' },
  { id: 'sesiones', label: 'Módulos y Sesiones' },
  { id: 'laboratorio', label: 'Caja Creativa' },
  { id: 'municipalidad', label: 'Gestión Municipal' },
  { id: 'bienestar', label: 'Empleo y Prevención' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const {
    content,
    isOwnerUnlocked,
    isEditMode,
    setIsEditMode,
    activePageId,
    navigateToPage,
    setEditorTarget,
  } = useSiteContent();

  const logoSrc = sanitizeMediaUrl(content.brand.logoUrl);

  const handlePageSelect = (pageId: string) => {
    setMobileOpen(false);
    navigateToPage(pageId);
  };

  return (
    <header
      className="sticky top-0 z-40 border-b border-[#E3DACF] backdrop-blur-md"
      style={{ backgroundColor: 'color-mix(in srgb, var(--app-bg) 94%, white)' }}
    >
      <div
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8"
        style={{ borderColor: '#240f2a' }}
      >
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handlePageSelect('home')}
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 text-left"
            style={{ color: 'var(--app-text)' }}
          >
            {logoSrc ? (
              <img
                src={logoSrc}
                alt={content.brand.name}
                referrerPolicy="no-referrer"
                className="h-8 w-auto max-w-[120px] rounded object-contain"
              />
            ) : (
              <span
                className="flex h-8 w-8 items-center justify-center rounded-none border-0 text-white"
                style={{
                  backgroundColor: 'var(--app-primary)',
                  borderRadius: '0px',
                  borderWidth: '0px',
                }}
              >
                <Compass className="h-4 w-4" />
              </span>
            )}
            <span className="font-display text-lg font-bold tracking-tight">
              {content.brand.name}
            </span>
          </button>

          {isEditMode && (
            <button
              type="button"
              onClick={() => setEditorTarget({ type: 'brand-logos' })}
              aria-label="Editar marca y logo"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#D4C9BA] bg-white text-[#1C1B19] hover:opacity-80"
              title="Cambiar logo o nombre"
            >
              <Pencil className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <nav
          aria-label="Navegación por páginas"
          className="clean-scroll hidden items-center gap-5 overflow-x-auto lg:flex"
        >
          {BUILTIN_PAGES.map((page) => {
            const isCurrent = activePageId === page.id;
            return (
              <button
                key={page.id}
                type="button"
                onClick={() => handlePageSelect(page.id)}
                aria-current={isCurrent ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 border-b-2 py-1 text-sm font-semibold transition-colors duration-150 ${
                  isCurrent ? '' : 'border-transparent text-[#524E48] hover:opacity-80'
                }`}
                style={
                  isCurrent
                    ? {
                        borderColor: 'var(--app-primary)',
                        color: 'var(--app-primary)',
                      }
                    : undefined
                }
              >
                {page.label}
              </button>
            );
          })}

          {content.customPages.map((page) => {
            const isCurrent = activePageId === page.id;
            return (
              <button
                key={page.id}
                type="button"
                onClick={() => handlePageSelect(page.id)}
                aria-current={isCurrent ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 border-b-2 py-1 text-sm font-semibold transition-colors duration-150 ${
                  isCurrent ? '' : 'border-transparent hover:opacity-80'
                }`}
                style={{
                  borderColor: isCurrent ? 'var(--app-accent)' : 'transparent',
                  color: isCurrent ? 'var(--app-accent)' : 'var(--app-primary)',
                }}
              >
                {page.navLabel}
              </button>
            );
          })}

          {isEditMode && (
            <button
              type="button"
              onClick={() => setEditorTarget({ type: 'new-page' })}
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-md border border-dashed px-2.5 py-1 text-xs font-semibold hover:opacity-80"
              style={{
                borderColor: 'var(--app-primary)',
                color: 'var(--app-primary)',
              }}
            >
              <Plus className="h-3 w-3" />
              Página
            </button>
          )}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {isEditMode && (
            <button
              type="button"
              onClick={() => setEditorTarget({ type: 'theme' })}
              className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-[#D4C9BA] bg-white px-3 py-2 text-xs font-semibold text-[#1C1B19] hover:opacity-85"
            >
              <Palette className="h-3.5 w-3.5" style={{ color: 'var(--app-accent)' }} />
              Fuentes y Colores
            </button>
          )}

          {isOwnerUnlocked && (
            <button
              type="button"
              onClick={() => setIsEditMode(!isEditMode)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors duration-150"
              style={
                isEditMode
                  ? {
                      borderColor: 'var(--app-accent)',
                      backgroundColor: 'var(--app-accent)',
                      color: '#ffffff',
                    }
                  : {
                      borderColor: '#D4C9BA',
                      backgroundColor: '#ffffff',
                      color: '#1C1B19',
                    }
              }
            >
              <Pencil className="h-3.5 w-3.5" />
              {isEditMode ? 'Salir de edición' : 'Editar página'}
            </button>
          )}

          {!isEditMode && (
            <button
              type="button"
              onClick={() => handlePageSelect('sesiones')}
              className="hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-sm font-semibold text-white transition-transform duration-150 hover:opacity-95 active:scale-[0.98]"
              style={{ backgroundColor: 'var(--app-primary)' }}
            >
              {content.brand.ctaLabel}
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D7CEC2] text-[#1C1B19] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="border-t border-[#E3DACF] px-4 py-4 lg:hidden"
          style={{ backgroundColor: 'var(--app-bg)' }}
        >
          <nav aria-label="Navegación móvil" className="flex flex-col gap-2">
            {BUILTIN_PAGES.map((page) => {
              const isCurrent = activePageId === page.id;
              return (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => handlePageSelect(page.id)}
                  className={`rounded-lg px-3 py-2 text-left text-sm font-semibold ${
                    isCurrent ? 'text-white' : 'text-[#1C1B19] hover:bg-black/5'
                  }`}
                  style={
                    isCurrent ? { backgroundColor: 'var(--app-primary)' } : undefined
                  }
                >
                  {page.label}
                </button>
              );
            })}

            {content.customPages.map((page) => {
              const isCurrent = activePageId === page.id;
              return (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => handlePageSelect(page.id)}
                  className={`rounded-lg px-3 py-2 text-left text-sm font-semibold ${
                    isCurrent ? 'text-white' : 'hover:bg-black/5'
                  }`}
                  style={
                    isCurrent
                      ? { backgroundColor: 'var(--app-accent)' }
                      : { color: 'var(--app-primary)' }
                  }
                >
                  {page.navLabel}
                </button>
              );
            })}

            {isEditMode && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setEditorTarget({ type: 'theme' });
                }}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg border border-[#D4C9BA] bg-white px-4 py-2 text-xs font-semibold text-[#1C1B19]"
              >
                <Palette className="h-3.5 w-3.5" />
                Elegir Fuentes y Colores
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
