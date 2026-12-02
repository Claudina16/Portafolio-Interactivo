import { ArrowRight, BookOpen, Building2, Compass, ShieldCheck } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

const PAGE_CARDS = [
  {
    id: 'sesiones',
    number: '01',
    title: 'Módulos y Sesiones',
    description:
      'Explora la arquitectura de los 5 módulos, el mapa mental global y las 14 sesiones con sus infografías, dinámicas vivenciales y videos.',
    cta: 'Abrir Módulos y Sesiones',
    icon: Compass,
  },
  {
    id: 'laboratorio',
    number: '02',
    title: 'Caja Creativa',
    description:
      'Practica de forma interactiva los Seis Sombreros para Pensar, la matriz SCAMPER y las 10 herramientas del Manual Vol. 2.',
    cta: 'Abrir Caja Creativa',
    icon: BookOpen,
  },
  {
    id: 'municipalidad',
    number: '03',
    title: 'Gestión Municipal y Microproyectos',
    description:
      'Consulta las 5 Gerencias de la Municipalidad de Guatemala, el ciclo de microproyectos en 5 pasos y el directorio de instituciones.',
    cta: 'Abrir Gestión Municipal',
    icon: Building2,
  },
  {
    id: 'bienestar',
    number: '04',
    title: 'Empleo y Prevención',
    description:
      'Prepárate con reglas ATS para CV, práctica de respiración cuadrada 4-4-4-4 y la guía interactiva de El Semáforo del Riesgo.',
    cta: 'Abrir Empleo y Prevención',
    icon: ShieldCheck,
  },
];

export default function HomeSectionsDirectory() {
  const { navigateToPage } = useSiteContent();

  return (
    <section
      className="py-14 sm:py-16"
      style={{ backgroundColor: 'var(--app-bg)', color: 'var(--app-text)' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p
            className="font-mono text-xs font-medium uppercase tracking-wider"
            style={{ color: 'var(--app-accent)' }}
          >
            Secciones del Diplomado
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            Explora cada área temática en su propia página
          </h2>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {PAGE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => navigateToPage(card.id)}
                className="group flex flex-col justify-between rounded-2xl border border-[#DFD5C8] bg-white p-6 text-left transition-all duration-150 hover:border-[#1C1B19]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="font-mono text-xs font-semibold uppercase tracking-wider tabular-nums"
                      style={{ color: 'var(--app-accent)' }}
                    >
                      Página {card.number}
                    </span>
                    <Icon className="h-5 w-5" style={{ color: 'var(--app-primary)' }} />
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-[#1C1B19]">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#524E48]">
                    {card.description}
                  </p>
                </div>

                <div
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold"
                  style={{ color: 'var(--app-primary)' }}
                >
                  <span>{card.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
