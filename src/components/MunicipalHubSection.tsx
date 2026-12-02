import { useMemo, useState } from 'react';
import { Building2, Download, Search, Users } from 'lucide-react';
import {
  INSTITUTIONS,
  MICROPROJECT_CYCLE,
  MUNICIPAL_MANAGEMENTS,
  type InstitutionItem,
} from '../data/diplomadoData';
import { resolveAssetUrl } from '../context/SiteContentContext';

const INSTITUTION_CATEGORIES: Array<'Todas' | InstitutionItem['category']> = [
  'Todas',
  'Medio ambiente',
  'Mujeres y autonomía',
  'Desarrollo social',
  'Cultura',
  'Emprendimiento y voluntariado',
];

export default function MunicipalHubSection() {
  const [selectedManagementId, setSelectedManagementId] = useState(
    MUNICIPAL_MANAGEMENTS[0].id,
  );
  const [selectedCategory, setSelectedCategory] = useState<
    'Todas' | InstitutionItem['category']
  >('Todas');
  const [instSearch, setInstSearch] = useState('');

  const activeManagement =
    MUNICIPAL_MANAGEMENTS.find((m) => m.id === selectedManagementId) ??
    MUNICIPAL_MANAGEMENTS[0];

  const filteredInstitutions = useMemo(() => {
    const q = instSearch.trim().toLowerCase();
    return INSTITUTIONS.filter((item) => {
      const catOk = selectedCategory === 'Todas' || item.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return `${item.name} ${item.acronym} ${item.focus} ${item.category}`
        .toLowerCase()
        .includes(q);
    });
  }, [selectedCategory, instSearch]);

  return (
    <section
      id="municipalidad"
      className="border-b border-[#E3DACF] bg-[#FAF7F2] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#0E5A5A]">
            Módulos 04 y 05 · Articulación Territorial
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1C1B19] sm:text-4xl">
            Gestión Municipal, Microproyectos e Instituciones Aliadas
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#524E48]">
            Conecta las necesidades de tu vecindario con las 5 gerencias de la Municipalidad
            de Guatemala, diseña microproyectos en 5 pasos y ubica aliados estratégicos.
          </p>
        </div>

        {/* 5 Municipal Managements Switcher */}
        <div className="mt-10 rounded-2xl border border-[#DFD5C8] bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EAE2D6] pb-5">
            <div>
              <h3 className="text-xl font-bold text-[#1C1B19]">
                Las 5 Gerencias de la Municipalidad de Guatemala
              </h3>
              <p className="mt-1 text-sm text-[#5E5850]">
                Selecciona cada gerencia para conocer sus competencias, programas y canal de gestión.
              </p>
            </div>
            <span className="font-mono text-xs text-[#6A635A]">
              COCODE → COMUDE → CODEDE
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Gerencias Municipales"
            className="clean-scroll mt-5 flex gap-2 overflow-x-auto pb-2"
          >
            {MUNICIPAL_MANAGEMENTS.map((gm) => {
              const active = gm.id === activeManagement.id;
              return (
                <button
                  key={gm.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedManagementId(gm.id)}
                  className={`whitespace-nowrap shrink-0 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors duration-150 ${
                    active
                      ? 'border-[#0E5A5A] bg-[#0E5A5A] text-white'
                      : 'border-[#DCD2C5] bg-[#FAF7F2] text-[#3F3B36] hover:border-[#0E5A5A]'
                  }`}
                >
                  {gm.name}
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-medium text-[#C84B31]">
                {activeManagement.leader}
              </p>
              <h4 className="mt-1 text-2xl font-bold text-[#1C1B19]">
                {activeManagement.name}
              </h4>
              <p className="mt-3 text-base leading-relaxed text-[#4F4A44]">
                {activeManagement.mandate}
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-[#2B2825]">
                {activeManagement.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0E5A5A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-5 border-t border-[#EAE2D6] pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
              <div>
                <h5 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5E5850]">
                  Dependencias y Programas Clave
                </h5>
                <ul className="mt-2.5 space-y-1.5 text-sm text-[#2B2825]">
                  {activeManagement.dependencies.map((dep) => (
                    <li key={dep} className="flex items-start gap-2">
                      <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0E5A5A]" />
                      <span>{dep}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 rounded-xl bg-[#FAF7F2] p-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0E5A5A]">
                    Canal de Acercamiento Vecinal
                  </p>
                  <p className="mt-1 text-sm text-[#2B2825]">
                    {activeManagement.citizenChannel}
                  </p>
                </div>
              </div>

              <a
                href={resolveAssetUrl(activeManagement.pdfUrl)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#0E5A5A] px-4 py-2 text-xs font-semibold text-[#0E5A5A] transition-colors duration-150 hover:bg-[#0E5A5A] hover:text-white"
              >
                <Download className="h-3.5 w-3.5" />
                Descargar Presentación de Gerencia (PDF)
              </a>
            </div>
          </div>
        </div>

        {/* 5-step Microproject Cycle */}
        <div className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C84B31]">
                Sesión 12 · Ciclo de Microproyectos
              </p>
              <h3 className="mt-1 text-2xl font-bold text-[#1C1B19]">
                Cinco pasos para convertir una idea en proyecto sostenible
              </h3>
            </div>
            <span className="font-mono text-xs text-[#6A635A]">
              Metas SMART · Checklist de 9 puntos
            </span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {MICROPROJECT_CYCLE.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#DFD5C8] bg-white p-5"
              >
                <span className="font-mono text-xl font-bold text-[#0E5A5A] tabular-nums">
                  {item.step}
                </span>
                <h4 className="mt-2 text-base font-bold text-[#1C1B19]">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#524E48]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Institutions Directory */}
        <div className="mt-12 rounded-2xl border border-[#DFD5C8] bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0E5A5A]">
                Guía de Instituciones Aliadas
              </p>
              <h3 className="mt-1 text-2xl font-bold text-[#1C1B19]">
                Directorio de respaldo institucional en Guatemala
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#7D756C]" />
                <input
                  type="search"
                  value={instSearch}
                  onChange={(e) => setInstSearch(e.target.value)}
                  placeholder="Filtrar institución..."
                  aria-label="Filtrar institución aliada"
                  className="w-full rounded-lg border border-[#D7CEC2] bg-[#FAF7F2] py-2 pr-3 pl-9 text-sm text-[#1C1B19] focus:border-[#0E5A5A] focus:outline-none"
                />
              </div>

              <a
                href={resolveAssetUrl('/assets/aistudio/GU_A_DE_INSTITUCIONES_a7f15205.pdf')}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-[#D4C9BA] bg-[#FAF7F2] px-3.5 py-2 text-xs font-semibold text-[#1C1B19] hover:border-[#0E5A5A]"
              >
                <Download className="h-3.5 w-3.5" />
                Guía Completa (PDF)
              </a>
            </div>
          </div>

          <div className="clean-scroll mt-5 flex gap-2 overflow-x-auto pb-2">
            {INSTITUTION_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                  selectedCategory === cat
                    ? 'border-[#0E5A5A] bg-[#0E5A5A] text-white'
                    : 'border-[#DCD2C5] bg-[#FAF7F2] text-[#3F3B36] hover:border-[#0E5A5A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredInstitutions.map((inst) => (
              <div
                key={inst.name}
                className="flex flex-col justify-between rounded-xl border border-[#EAE2D6] bg-[#FAF7F2] p-4"
              >
                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#C84B31]">
                    {inst.category} · {inst.acronym}
                  </p>
                  <h4 className="mt-1.5 text-base font-bold text-[#1C1B19]">
                    {inst.name}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#524E48]">
                    {inst.focus}
                  </p>
                </div>
                <p className="mt-3 flex items-center gap-1.5 border-t border-[#E3DACF] pt-2.5 font-mono text-xs text-[#0E5A5A]">
                  <Users className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{inst.contact}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
