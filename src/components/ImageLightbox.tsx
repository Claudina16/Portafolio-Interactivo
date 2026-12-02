import { useEffect } from 'react';
import { X, Download } from 'lucide-react';
import { sanitizeMediaUrl } from '../context/SiteContentContext';

interface ImageLightboxProps {
  src: string | null;
  title: string;
  subtitle?: string;
  onClose: () => void;
}

export default function ImageLightbox({
  src,
  title,
  subtitle,
  onClose,
}: ImageLightboxProps) {
  useEffect(() => {
    if (!src) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [src, onClose]);

  const resolvedSrc = sanitizeMediaUrl(src ?? undefined);
  if (!src || !resolvedSrc) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141311]/90 p-4 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#1C1B19] text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold text-white">{title}</h3>
            {subtitle && (
              <p className="truncate text-xs text-white/70">{subtitle}</p>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={resolvedSrc}
              download
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/20 px-3 py-1.5 text-xs font-medium text-white transition-colors duration-150 hover:bg-white/10"
            >
              <Download className="h-3.5 w-3.5" />
              Descargar
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar vista ampliada"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 text-white transition-colors duration-150 hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="clean-scroll flex-1 overflow-auto bg-[#121110] p-4 flex items-center justify-center">
          <img
            src={resolvedSrc}
            alt={title}
            referrerPolicy="no-referrer"
            className="max-h-[78vh] w-auto rounded-lg object-contain"
          />
        </div>
      </div>
    </div>
  );
}
