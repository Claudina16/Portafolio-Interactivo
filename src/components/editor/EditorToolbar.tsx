import { useRef, useState, type ChangeEvent } from 'react';
import {
  Check,
  Code2,
  Copy,
  Download,
  FilePlus2,
  Image as ImageIcon,
  Layers,
  Lock,
  Palette,
  RotateCcw,
  Upload,
  X,
} from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';

export default function EditorToolbar() {
  const {
    content,
    isEditMode,
    setIsEditMode,
    lockOwnerMode,
    setEditorTarget,
    setDownloadModalOpen,
    importContentJson,
    resetToDefaults,
    storageWarning,
    clearStorageWarning,
  } = useSiteContent();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  if (!isEditMode) return null;

  const handleExport = () => {
    const dataStr = JSON.stringify(content, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'efci_guatemala_contenido.json';
    anchor.click();
    URL.revokeObjectURL(url);
    setFeedback('Respaldo JSON descargado.');
    window.setTimeout(() => setFeedback(null), 3000);
  };

  const handleImport = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = importContentJson(text);
    setFeedback(res.message);
    window.setTimeout(() => setFeedback(null), 3500);
    e.target.value = '';
  };

  return (
    <>
      <div className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-6xl -translate-x-1/2 rounded-2xl border border-[#2F2C28] bg-[#1C1B19]/95 px-4 py-3 text-white shadow-xl backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
            <span className="text-xs font-semibold tracking-wide text-white">
              Modo Edición activo
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setEditorTarget({ type: 'theme' })}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-amber-400/50 bg-amber-500/20 px-3 py-1.5 text-xs font-semibold text-amber-200 hover:bg-amber-500/30"
            >
              <Palette className="h-3.5 w-3.5" />
              Fuentes y Colores
            </button>

            <button
              type="button"
              onClick={() => setEditorTarget({ type: 'brand-logos' })}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/15"
            >
              <ImageIcon className="h-3.5 w-3.5" />
              Logos y Marca
            </button>

            <button
              type="button"
              onClick={() => setEditorTarget({ type: 'new-session' })}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/15"
            >
              <Layers className="h-3.5 w-3.5" />
              + Nueva Sesión
            </button>

            <button
              type="button"
              onClick={() => setEditorTarget({ type: 'new-page' })}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#10B981]/50 bg-[#0E5A5A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#127070]"
            >
              <FilePlus2 className="h-3.5 w-3.5" />
              + Nueva Página
            </button>

            <button
              type="button"
              onClick={() => setDownloadModalOpen(true)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-emerald-400/50 bg-emerald-500/20 px-2.5 py-1.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/30"
              title="Descargar todo el proyecto en HTML y CSS puro"
            >
              <Code2 className="h-3.5 w-3.5" />
              HTML y CSS
            </button>

            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/20 px-2.5 py-1.5 text-xs font-medium text-white/90 hover:bg-white/10"
              title="Descargar copia JSON de tus cambios"
            >
              <Download className="h-3.5 w-3.5" />
              Exportar JSON
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/20 px-2.5 py-1.5 text-xs font-medium text-white/90 hover:bg-white/10"
              title="Importar copia JSON guardada"
            >
              <Upload className="h-3.5 w-3.5" />
              Importar
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImport}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-white/15 px-2.5 py-1.5 text-xs font-medium text-white/75 hover:border-red-400/60 hover:text-red-300"
              title="Restaurar contenido original"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Restaurar
            </button>

            <button
              type="button"
              onClick={async () => {
                const publicUrl = `${window.location.origin}${window.location.pathname}`;
                try {
                  await navigator.clipboard.writeText(publicUrl);
                  setFeedback('Enlace público copiado (los visitantes no verán botones de edición).');
                } catch {
                  setFeedback(`Comparte este enlace público: ${publicUrl}`);
                }
                window.setTimeout(() => setFeedback(null), 4000);
              }}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-sky-400/50 bg-sky-500/20 px-2.5 py-1.5 text-xs font-semibold text-sky-200 hover:bg-sky-500/30"
              title="Copiar enlace sin controles de edición para visitantes"
            >
              <Copy className="h-3.5 w-3.5" />
              Copiar enlace público
            </button>

            <button
              type="button"
              onClick={() => setIsEditMode(false)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-white px-3.5 py-1.5 text-xs font-bold text-[#1C1B19] hover:bg-[#EFE8DD]"
            >
              <Check className="h-3.5 w-3.5" />
              Vista Previa
            </button>

            <button
              type="button"
              onClick={lockOwnerMode}
              className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-white/25 px-2.5 py-1.5 text-xs font-medium text-white/85 hover:bg-white/10"
              title="Cerrar sesión de propietaria y ocultar el botón de edición"
            >
              <Lock className="h-3.5 w-3.5" />
              Bloquear edición
            </button>
          </div>
        </div>

        {(feedback || storageWarning) && (
          <div className="mt-2 flex items-center justify-between gap-2 border-t border-white/10 pt-2 text-xs text-amber-300">
            <span>{storageWarning || feedback}</span>
            {storageWarning && (
              <button
                type="button"
                onClick={clearStorageWarning}
                className="text-white/70 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}
      </div>

      {confirmReset && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#DFD5C8] bg-white p-6 shadow-xl">
            <h3 className="text-lg font-bold text-[#1C1B19]">
              ¿Restaurar contenido original?
            </h3>
            <p className="mt-2 text-sm text-[#524E48]">
              Se perderán las ediciones de texto, logos y páginas adicionales que no hayas
              exportado a JSON.
            </p>
            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-[#D4C9BA] px-4 py-2 text-xs font-semibold text-[#1C1B19]"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  resetToDefaults();
                  setConfirmReset(false);
                }}
                className="rounded-lg bg-[#C84B31] px-4 py-2 text-xs font-semibold text-white hover:bg-[#A63B24]"
              >
                Sí, restaurar todo
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
