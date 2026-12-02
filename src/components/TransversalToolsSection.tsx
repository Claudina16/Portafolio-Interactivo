import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {
  ATS_RULES,
  EMPLOYABILITY_PILLARS,
  INTERVIEW_QUESTIONS,
  SEMAFORO_ZONES,
} from '../data/diplomadoData';
import { resolveAssetUrl } from '../context/SiteContentContext';

const BREATH_PHASES = [
  { label: 'Inhala suave', duration: 4 },
  { label: 'Sostén el aire', duration: 4 },
  { label: 'Exhala lento', duration: 4 },
  { label: 'Pausa serena', duration: 4 },
];

export default function TransversalToolsSection() {
  const [breathActive, setBreathActive] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(4);
  const [cyclesDone, setCyclesDone] = useState(0);

  const [selectedZoneId, setSelectedZoneId] = useState<'verde' | 'amarilla' | 'roja'>(
    'verde',
  );

  useEffect(() => {
    if (!breathActive) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        setPhaseIdx((currentPhase) => {
          const next = (currentPhase + 1) % BREATH_PHASES.length;
          if (next === 0) setCyclesDone((c) => c + 1);
          return next;
        });
        return 4;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [breathActive]);

  const resetBreathing = () => {
    setBreathActive(false);
    setPhaseIdx(0);
    setSecondsLeft(4);
    setCyclesDone(0);
  };

  const activeZone =
    SEMAFORO_ZONES.find((z) => z.id === selectedZoneId) ?? SEMAFORO_ZONES[0];

  const currentPhase = BREATH_PHASES[phaseIdx];

  return (
    <section id="bienestar" className="border-b border-[#E3DACF] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#C84B31]">
            Ejes Transversales EFCI
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1C1B19] sm:text-4xl">
            Empleabilidad con propósito y prevención relacional
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#524E48]">
            Herramientas prácticas para proyectar el talento profesional ante sistemas ATS y
            reconocer a tiempo señales de cuidado o alerta mediante El Semáforo del Riesgo.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Employability & 4-4-4-4 Breathing */}
          <div className="rounded-2xl border border-[#DFD5C8] bg-[#FAF7F2] p-6 sm:p-8 lg:col-span-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Briefcase className="h-5 w-5 text-[#0E5A5A]" />
                <h3 className="text-xl font-bold text-[#1C1B19]">
                  Ruta de Empleabilidad y CV ATS
                </h3>
              </div>
              <a
                href={resolveAssetUrl('/assets/aistudio/Herramientas_para_la_Busqueda_de_Empleo.__EFCI_09e3035b.pdf')}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-[#0E5A5A] underline-offset-4 hover:underline"
              >
                Guía PDF
              </a>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {EMPLOYABILITY_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-[#E3DACF] bg-white p-3.5"
                >
                  <p className="text-sm font-bold text-[#0E5A5A]">{pillar.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#524E48]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-[#E3DACF] pt-5">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5E5850]">
                Claves para superar filtros ATS y entrevistas
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-[#2B2825]">
                {ATS_RULES.map((rule) => (
                  <li key={rule} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0E5A5A]" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive 4-4-4-4 Square Breathing Timer */}
            <div className="mt-6 rounded-xl border border-[#D7CEC2] bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C84B31]">
                    Práctica guiada · Antes de tu entrevista
                  </p>
                  <h4 className="mt-0.5 text-base font-bold text-[#1C1B19]">
                    Respiración Cuadrada 4-4-4-4
                  </h4>
                </div>
                <span className="font-mono text-xs text-[#5E5850] tabular-nums">
                  Ciclos: {cyclesDone}
                </span>
              </div>

              <div className="mt-4 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl border-2 border-[#0E5A5A] bg-[#FAF7F2] font-mono text-2xl font-bold text-[#0E5A5A] tabular-nums">
                    {secondsLeft}s
                  </div>
                  <div>
                    <p className="text-base font-bold text-[#1C1B19]">
                      {breathActive ? currentPhase.label : 'Listo para comenzar'}
                    </p>
                    <p className="text-xs text-[#5E5850]">
                      Paso {phaseIdx + 1} de 4 · 4 segundos por lado
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setBreathActive((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0E5A5A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0B4747]"
                  >
                    {breathActive ? (
                      <>
                        <Pause className="h-3.5 w-3.5" />
                        Pausar
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" />
                        Iniciar
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={resetBreathing}
                    aria-label="Reiniciar respiración"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#D7CEC2] text-[#3F3B36] hover:border-[#0E5A5A]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-5 space-y-2.5 border-t border-[#E3DACF] pt-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5E5850]">
                Preguntas frecuentes de entrevista
              </p>
              {INTERVIEW_QUESTIONS.map((iq) => (
                <details
                  key={iq.q}
                  className="rounded-lg border border-[#E3DACF] bg-white px-4 py-2.5 text-sm"
                >
                  <summary className="cursor-pointer font-semibold text-[#1C1B19]">
                    {iq.q}
                  </summary>
                  <p className="mt-2 text-xs leading-relaxed text-[#524E48]">{iq.tip}</p>
                </details>
              ))}
            </div>
          </div>

          {/* Right: El Semáforo del Riesgo */}
          <div className="rounded-2xl border border-[#DFD5C8] bg-[#FAF7F2] p-6 sm:p-8 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-bold text-[#1C1B19]">
                  El Semáforo del Riesgo (RdR)
                </h3>
                <p className="text-xs text-[#5E5850]">
                  Metodología de prevención relacional por Loretta Valle
                </p>
              </div>
              <a
                href={resolveAssetUrl('/assets/aistudio/SEMAFORO_BORCHURE_331e78a0.pdf')}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-[#0E5A5A] underline-offset-4 hover:underline"
              >
                Brochure PDF
              </a>
            </div>

            {/* Dual-coded interactive zone selector */}
            <div
              role="tablist"
              aria-label="Zonas del Semáforo del Riesgo"
              className="mt-5 grid grid-cols-3 gap-2"
            >
              {SEMAFORO_ZONES.map((zone) => {
                const selected = zone.id === activeZone.id;
                const Icon =
                  zone.id === 'verde'
                    ? ShieldCheck
                    : zone.id === 'amarilla'
                      ? AlertTriangle
                      : ShieldAlert;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setSelectedZoneId(zone.id)}
                    className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition-all duration-150 ${
                      selected
                        ? 'bg-white ring-2'
                        : 'border-[#DCD2C5] bg-white/70 text-[#4F4A44] hover:bg-white'
                    }`}
                    style={
                      selected
                        ? {
                            borderColor: zone.colorHex,
                            color: zone.colorHex,
                            boxShadow: `0 0 0 1px ${zone.colorHex}`,
                          }
                        : undefined
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" style={{ color: zone.colorHex }} />
                    <span className="whitespace-nowrap">{zone.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 rounded-xl border border-[#DFD5C8] bg-white p-5 sm:p-6">
              <div className="flex items-center gap-2">
                {activeZone.id === 'verde' && (
                  <ShieldCheck className="h-5 w-5 text-[#059669]" />
                )}
                {activeZone.id === 'amarilla' && (
                  <AlertTriangle className="h-5 w-5 text-[#D97706]" />
                )}
                {activeZone.id === 'roja' && (
                  <ShieldAlert className="h-5 w-5 text-[#DC2626]" />
                )}
                <span
                  className="font-mono text-xs font-bold tracking-wider"
                  style={{ color: activeZone.colorHex }}
                >
                  {activeZone.statusTag}
                </span>
              </div>

              <h4 className="mt-2 text-lg font-bold text-[#1C1B19]">
                {activeZone.subtitle}
              </h4>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {activeZone.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-lg border border-[#EAE2D6] p-3.5"
                    style={{ backgroundColor: activeZone.bgTintHex }}
                  >
                    <p className="text-sm font-bold text-[#1C1B19]">{pillar.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#3F3B36]">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 border-t border-[#EAE2D6] pt-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5E5850]">
                  Indicadores clave a observar
                </p>
                <ul className="mt-2 space-y-1.5 text-sm text-[#2B2825]">
                  {activeZone.warningSignals.map((sig) => (
                    <li key={sig} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: activeZone.colorHex }}
                      />
                      <span>{sig}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p
                className="mt-5 rounded-lg border px-4 py-3 text-sm font-medium text-[#1C1B19]"
                style={{
                  borderColor: activeZone.colorHex,
                  backgroundColor: activeZone.bgTintHex,
                }}
              >
                <span className="font-bold">Acción recomendada:</span>{' '}
                {activeZone.actionStep}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
