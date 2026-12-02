import { useState } from 'react';
import { Download, Lightbulb, Sparkles } from 'lucide-react';
import {
  CREATIVITY_TOOLS,
  SCAMPER_CHALLENGES,
  SCAMPER_STEPS,
  SIX_HATS,
} from '../data/diplomadoData';
import { resolveAssetUrl } from '../context/SiteContentContext';

type LabTab = 'sombreros' | 'scamper' | 'herramientas';

export default function CreativityLabSection() {
  const [activeTab, setActiveTab] = useState<LabTab>('sombreros');
  const [selectedHatId, setSelectedHatId] = useState<string>(SIX_HATS[0].id);
  const [selectedChallengeId, setSelectedChallengeId] = useState<string>(
    SCAMPER_CHALLENGES[0].id,
  );
  const [selectedScamperLetter, setSelectedScamperLetter] = useState<string>('S');
  const [customIdea, setCustomIdea] = useState('');
  const [phaseFilter, setPhaseFilter] = useState<'Todas' | 'Divergente' | 'Convergente' | 'Mixto'>('Todas');

  const activeHat = SIX_HATS.find((h) => h.id === selectedHatId) ?? SIX_HATS[0];
  const activeScamper =
    SCAMPER_STEPS.find((s) => s.letter === selectedScamperLetter) ?? SCAMPER_STEPS[0];

  const visibleTools = CREATIVITY_TOOLS.filter(
    (t) => phaseFilter === 'Todas' || t.phase === phaseFilter,
  );

  return (
    <section
      id="laboratorio"
      className="border-b border-[#E3DACF] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#C84B31]">
              Caja de Herramientas Creativas
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1C1B19] sm:text-4xl">
              Practica los métodos de ideación del diplomado
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#524E48]">
              Explora de forma interactiva los Seis Sombreros de Edward de Bono, la matriz
              SCAMPER aplicada a retos locales y el repertorio de 10 herramientas del Manual Vol. 2.
            </p>
          </div>

          <a
            href={resolveAssetUrl('/assets/aistudio/Herramientas_para_lacreatividad__2__bed38451.pdf')}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start whitespace-nowrap shrink-0 rounded-xl border border-[#D4C9BA] bg-[#FAF7F2] px-4 py-2.5 text-xs font-semibold text-[#1C1B19] transition-colors duration-150 hover:border-[#0E5A5A] hover:text-[#0E5A5A]"
          >
            <Download className="h-3.5 w-3.5" />
            Manual Vol. 2 Completo (PDF)
          </a>
        </div>

        {/* Sub-navigation tabs */}
        <div
          role="tablist"
          aria-label="Herramientas del laboratorio creativo"
          className="mt-8 flex flex-wrap gap-2 border-b border-[#E7DFD3] pb-4"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'sombreros'}
            onClick={() => setActiveTab('sombreros')}
            className={`whitespace-nowrap shrink-0 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
              activeTab === 'sombreros'
                ? 'border-[#0E5A5A] bg-[#0E5A5A] text-white'
                : 'border-[#DCD2C5] bg-[#FAF7F2] text-[#3F3B36] hover:border-[#0E5A5A]'
            }`}
          >
            Seis Sombreros para Pensar
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'scamper'}
            onClick={() => setActiveTab('scamper')}
            className={`whitespace-nowrap shrink-0 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
              activeTab === 'scamper'
                ? 'border-[#0E5A5A] bg-[#0E5A5A] text-white'
                : 'border-[#DCD2C5] bg-[#FAF7F2] text-[#3F3B36] hover:border-[#0E5A5A]'
            }`}
          >
            Matriz Interactiva SCAMPER
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'herramientas'}
            onClick={() => setActiveTab('herramientas')}
            className={`whitespace-nowrap shrink-0 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
              activeTab === 'herramientas'
                ? 'border-[#0E5A5A] bg-[#0E5A5A] text-white'
                : 'border-[#DCD2C5] bg-[#FAF7F2] text-[#3F3B36] hover:border-[#0E5A5A]'
            }`}
          >
            10 Herramientas (Vol. 2)
          </button>
        </div>

        {/* Tab 1: Six Hats */}
        {activeTab === 'sombreros' && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-5">
              {SIX_HATS.map((hat) => {
                const isSelected = hat.id === activeHat.id;
                return (
                  <button
                    key={hat.id}
                    type="button"
                    onClick={() => setSelectedHatId(hat.id)}
                    className={`flex flex-col items-start rounded-xl border p-4 text-left transition-all duration-150 ${
                      isSelected
                        ? 'ring-2 ring-[#0E5A5A] border-[#0E5A5A] bg-[#FAF7F2]'
                        : 'border-[#E3DACF] bg-white hover:border-[#B8ACA0]'
                    }`}
                  >
                    <span
                      className="h-7 w-11 rounded-md border"
                      style={{
                        backgroundColor: hat.colorHex,
                        borderColor: hat.borderHex,
                      }}
                    />
                    <span className="mt-3 text-sm font-bold text-[#1C1B19]">
                      {hat.name}
                    </span>
                    <span className="mt-1 text-xs leading-snug text-[#5E5850]">
                      {hat.focus}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-[#DFD5C8] bg-[#FAF7F2] p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="inline-flex items-center rounded-lg border px-3 py-1 text-xs font-bold"
                  style={{
                    backgroundColor: activeHat.colorHex,
                    color: activeHat.textHex,
                    borderColor: activeHat.borderHex,
                  }}
                >
                  {activeHat.name}
                </span>
                <span className="text-sm font-semibold text-[#5E5850]">
                  {activeHat.focus}
                </span>
              </div>

              <p className="mt-4 text-lg font-medium leading-relaxed text-[#1C1B19]">
                {activeHat.attitude}
              </p>

              <div className="mt-6 grid gap-5 border-t border-[#E3DACF] pt-5 sm:grid-cols-2">
                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0E5A5A]">
                    Preguntas para Facilitar
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm text-[#35312D]">
                    {activeHat.guidingQuestions.map((q) => (
                      <li key={q} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C84B31]" />
                        <span>{q}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0E5A5A]">
                    Ejemplo en Sesión 10 (Emprendimiento)
                  </h3>
                  <p className="mt-2.5 rounded-xl border border-[#E3DACF] bg-white p-4 text-sm italic leading-relaxed text-[#3F3B36]">
                    &ldquo;{activeHat.examplePhrase}&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: SCAMPER */}
        {activeTab === 'scamper' && (
          <div className="mt-8 space-y-6">
            <div className="flex flex-col gap-4 rounded-2xl border border-[#DFD5C8] bg-[#FAF7F2] p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0E5A5A]">
                  1. Elige un reto comunitario o escribe el tuyo
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {SCAMPER_CHALLENGES.map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setSelectedChallengeId(ch.id)}
                      className={`whitespace-nowrap shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                        selectedChallengeId === ch.id
                          ? 'border-[#0E5A5A] bg-[#0E5A5A] text-white'
                          : 'border-[#D7CEC2] bg-white text-[#3F3B36] hover:border-[#0E5A5A]'
                      }`}
                    >
                      {ch.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="w-full sm:w-72">
                <label
                  htmlFor="scamper-custom-idea"
                  className="block text-xs font-medium text-[#5E5850]"
                >
                  Tu iniciativa propia (opcional):
                </label>
                <input
                  id="scamper-custom-idea"
                  type="text"
                  value={customIdea}
                  onChange={(e) => setCustomIdea(e.target.value)}
                  placeholder="Ej. Comedor comunitario juvenil"
                  className="mt-1 w-full rounded-lg border border-[#D7CEC2] bg-white px-3 py-2 text-sm text-[#1C1B19] placeholder:text-[#8E867B] focus:border-[#0E5A5A] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-7 lg:col-span-5 lg:grid-cols-1">
                {SCAMPER_STEPS.map((step) => {
                  const active = step.letter === activeScamper.letter;
                  return (
                    <button
                      key={step.letter}
                      type="button"
                      onClick={() => setSelectedScamperLetter(step.letter)}
                      className={`flex items-center justify-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors duration-150 lg:justify-start ${
                        active
                          ? 'border-[#C84B31] bg-[#C84B31] text-white'
                          : 'border-[#E3DACF] bg-white text-[#1C1B19] hover:border-[#C84B31]'
                      }`}
                    >
                      <span className="font-mono text-base font-bold">{step.letter}</span>
                      <span className="hidden text-sm font-semibold lg:inline">
                        {step.verb}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl border border-[#DFD5C8] bg-white p-6 sm:p-8 lg:col-span-7">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C84B31]">
                  Lente {activeScamper.letter} · {activeScamper.verb}
                </p>
                <h3 className="mt-2 text-2xl font-bold text-[#1C1B19]">
                  {activeScamper.question}
                </h3>

                {customIdea.trim() && (
                  <p className="mt-3 rounded-xl bg-[#FAF7F2] px-4 py-3 text-sm text-[#0E5A5A]">
                    <span className="font-semibold">Pregunta aplicada a &ldquo;{customIdea.trim()}&rdquo;:</span>{' '}
                    ¿Cómo podrías <strong>{activeScamper.verb.toLowerCase()}</strong> un elemento clave de{' '}
                    <em>{customIdea.trim()}</em> para hacerlo más participativo o sostenible?
                  </p>
                )}

                <div className="mt-6 border-t border-[#EAE2D6] pt-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5E5850]">
                    <Lightbulb className="h-4 w-4 text-[#D97706]" />
                    Idea guía para el reto seleccionado
                  </div>
                  <p className="mt-2.5 text-base leading-relaxed text-[#2B2825]">
                    {activeScamper.examples[selectedChallengeId]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: 10 Creativity Tools */}
        {activeTab === 'herramientas' && (
          <div className="mt-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {(['Todas', 'Divergente', 'Convergente', 'Mixto'] as const).map(
                  (phase) => (
                    <button
                      key={phase}
                      type="button"
                      onClick={() => setPhaseFilter(phase)}
                      className={`whitespace-nowrap shrink-0 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                        phaseFilter === phase
                          ? 'border-[#0E5A5A] bg-[#0E5A5A] text-white'
                          : 'border-[#DCD2C5] bg-[#FAF7F2] text-[#3F3B36] hover:border-[#0E5A5A]'
                      }`}
                    >
                      Fase: {phase}
                    </button>
                  ),
                )}
              </div>
              <span className="font-mono text-xs text-[#6A635A] tabular-nums">
                Mostrando {visibleTools.length} técnicas del Manual Vol. 2
              </span>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {visibleTools.map((tool) => (
                <article
                  key={tool.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E3DACF] bg-[#FAF7F2] p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-semibold text-[#C84B31] tabular-nums">
                        Herramienta {tool.number} · {tool.phase}
                      </span>
                      <Sparkles className="h-4 w-4 text-[#0E5A5A]" />
                    </div>
                    <h3 className="mt-2 text-lg font-bold text-[#1C1B19]">
                      {tool.name}
                    </h3>
                    <p className="text-xs font-medium text-[#6A635A]">
                      Referente: {tool.authorOrOrigin}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#4F4A44]">
                      {tool.summary}
                    </p>
                  </div>

                  <p className="mt-4 border-t border-[#E3DACF] pt-3 text-xs leading-relaxed text-[#2B2825]">
                    <span className="font-semibold text-[#0E5A5A]">En taller:</span>{' '}
                    {tool.howToApply}
                  </p>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
