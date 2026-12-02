import { useState } from 'react';
import { Archive, Code2, Download, ExternalLink, Loader2, X } from 'lucide-react';
import { resolveAssetUrl, useSiteContent } from '../context/SiteContentContext';
import {
  generateHtmlCssBundle,
  LOCAL_IMAGES_TO_BUNDLE,
} from '../utils/htmlCssExport';
import { buildZipBytes, type ZipEntryInput } from '../utils/zipBuilder';

export default function HtmlCssDownloadModal() {
  const { content, downloadModalOpen, setDownloadModalOpen } = useSiteContent();
  const [isPackaging, setIsPackaging] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  if (!downloadModalOpen) return null;

  const triggerDownload = (filename: string, blob: Blob) => {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const filesPreview = generateHtmlCssBundle(content);

  const handleDownloadSingleFile = (filename: string) => {
    const body = filesPreview[filename];
    if (!body) return;
    const mime = filename.endsWith('.css')
      ? 'text/css;charset=utf-8'
      : 'text/html;charset=utf-8';
    triggerDownload(filename, new Blob([body], { type: mime }));
    setStatusMsg(`Archivo ${filename} descargado.`);
  };

  const handleDownloadZip = async () => {
    setIsPackaging(true);
    setStatusMsg(null);
    try {
      const baseOrigin = new URL(
        import.meta.env.BASE_URL || '/',
        window.location.origin,
      ).href.replace(/\/$/, '');
      const portableFiles = generateHtmlCssBundle(content, {
        useRelativeLocalImages: true,
        aistudioOrigin: baseOrigin,
      });

      const entries: ZipEntryInput[] = Object.entries(portableFiles).map(
        ([name, body]) => ({
          path: name,
          data: body,
        }),
      );

      entries.push({
        path: 'LEEME.txt',
        data: [
          'EFCI Guatemala — Proyecto HTML y CSS',
          '====================================',
          '',
          'Archivos incluidos:',
          '- index.html (Presentación, introducción y agradecimiento institucional)',
          '- sesiones.html (5 módulos y las 14 sesiones del diplomado)',
          '- caja-creativa.html (Seis Sombreros, SCAMPER y 10 herramientas)',
          '- gestion-municipal.html (5 Gerencias Municipales, microproyectos y directorio)',
          '- empleo-prevencion.html (Empleabilidad ATS, respiración 4-4-4-4 y Semáforo del Riesgo)',
          '- diplomado-completo.html (Todo el diplomado en un solo archivo HTML+CSS)',
          '- styles.css (Hoja de estilos compartida)',
          '- assets/images/* (Ilustraciones locales listas para abrir sin servidor)',
          '',
          'Para abrir el sitio: descomprime esta carpeta y haz doble clic en index.html.',
          'copy rigth 2026 Claudina Rivera',
        ].join('\n'),
      });

      await Promise.all(
        LOCAL_IMAGES_TO_BUNDLE.map(async (imgPath) => {
          try {
            const resp = await fetch(resolveAssetUrl(imgPath));
            if (!resp.ok) return;
            const buf = new Uint8Array(await resp.arrayBuffer());
            const zipRelPath = imgPath.replace(/^\/src\//, '');
            entries.push({ path: zipRelPath, data: buf });
          } catch {
            // Skip unavailable optional image
          }
        }),
      );

      const zipBytes = buildZipBytes(entries);
      const copyBuffer = new Uint8Array(zipBytes.byteLength);
      copyBuffer.set(zipBytes);
      triggerDownload(
        'efci-guatemala-html-css.zip',
        new Blob([copyBuffer.buffer], { type: 'application/zip' }),
      );
      setStatusMsg('Paquete ZIP completo descargado (efci-guatemala-html-css.zip).');
    } finally {
      setIsPackaging(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Descargar proyecto HTML y CSS"
      onClick={() => setDownloadModalOpen(false)}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-[#DFD5C8] bg-white p-6 text-[#1C1B19] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-lg text-white"
              style={{ backgroundColor: 'var(--app-primary)' }}
            >
              <Code2 className="h-4 w-4" />
            </span>
            <div>
              <h3 className="font-display text-lg font-bold">
                Descargar archivos en formato HTML y CSS
              </h3>
              <p className="text-xs text-[#524E48]">
                Descarga todo el proyecto empacado en un solo .ZIP o descarga cada página por separado.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setDownloadModalOpen(false)}
            aria-label="Cerrar"
            className="rounded-lg border border-[#D7CEC2] p-1.5 text-[#3F3B36]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 rounded-xl border border-[#D5E4E1] bg-[#F3F9F8] p-4">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-bold text-[#1C1B19]">
                Paquete completo listo para abrir o subir a tu servidor (.ZIP)
              </p>
              <p className="mt-0.5 text-xs text-[#4F4A44]">
                Incluye todas las páginas HTML, styles.css e ilustraciones en una sola descarga.
              </p>
            </div>
            <button
              type="button"
              disabled={isPackaging}
              onClick={handleDownloadZip}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-xs font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
              style={{ backgroundColor: 'var(--app-primary)' }}
            >
              {isPackaging ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Archive className="h-4 w-4" />
              )}
              {isPackaging ? 'Preparando ZIP...' : 'Descargar Todo (.ZIP)'}
            </button>
          </div>
        </div>

        <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#5E5850]">
          O descarga archivos individuales:
        </p>

        <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
          {Object.keys(filesPreview).map((filename) => (
            <button
              key={filename}
              type="button"
              onClick={() => handleDownloadSingleFile(filename)}
              className="flex items-center justify-between rounded-lg border border-[#DFD5C8] bg-[#FAF7F2] px-3 py-2 text-left text-xs font-semibold hover:border-[#0E5A5A]"
            >
              <span className="truncate font-mono">{filename}</span>
              <Download className="h-3.5 w-3.5 shrink-0 text-[#0E5A5A]" />
            </button>
          ))}
        </div>

        {statusMsg && (
          <p className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800">
            {statusMsg}
          </p>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE2D6] pt-4">
          <a
            href={resolveAssetUrl('/html-css/index.html')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E5A5A] hover:underline"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Abrir versión estática /html-css/index.html
          </a>
          <button
            type="button"
            onClick={() => setDownloadModalOpen(false)}
            className="rounded-lg border border-[#D4C9BA] px-4 py-2 text-xs font-semibold text-[#1C1B19]"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
