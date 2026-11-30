const CAPABILITY_COLUMNS = [
  {
    index: '01.',
    title: 'Frontend & Sistemas UI',
    summary:
      'Interfaces accesibles, rápidas y responsivas para celular, tablet y escritorio, sin depender de un único framework.',
    evidence:
      'Demostrado en React 19 (TanStack Query, React Aria) y Svelte 5 (Runes, WCAG 2.2) con Tailwind CSS v4 y tipografía tabular.',
  },
  {
    index: '02.',
    title: 'Backend, APIs & Validación',
    summary:
      'Integración de servicios externos con validación estricta en runtime, manejo de timeouts, rate limiting y fallbacks resilientes.',
    evidence:
      'Demostrado en TreguaAR (Express stateless hacia api.bcra.gob.ar + Zod) y ReciboEnRegla (API IPC INDEC + Stale-While-Revalidate + Valibot).',
  },
  {
    index: '03.',
    title: 'Local-First, Cripto & PWA',
    summary:
      'Procesamiento complejo en el dispositivo cuando la privacidad o el costo de infraestructura lo exigen, incluso 100% offline.',
    evidence:
      'Demostrado en CuidaTope y ReciboEnRegla mediante IndexedDB (Dexie v4), WebAssembly, OCR local, Web Crypto API (PBKDF2) y Workbox.',
  },
  {
    index: '04.',
    title: 'Adaptabilidad & Agentic AI',
    summary:
      'Capacidad de abordar cualquier lenguaje, stack o dominio regulatorio apoyado en flujos de Agentic AI y verificación automatizada.',
    evidence:
      'Respaldado por pruebas unitarias con Vitest, tipado estricto TypeScript (tsc --noEmit) y lógica de dominio determinística auditable.',
  },
];

export function CapabilitiesSection() {
  return (
    <section id="capacidades" className="border-b border-slate-800/70 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-sky-300">
            Criterio de ingeniería
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            Capacidades verificables en código real
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Cada área técnica que presento ante una búsqueda laboral está respaldada directamente por módulos en producción dentro de estos repositorios.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {CAPABILITY_COLUMNS.map((item) => (
            <div
              key={item.title}
              className="border-t border-slate-800/90 pt-6"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-sm font-semibold text-sky-300 tabular-nums">
                  {item.index}
                </span>
                <h3 className="font-display text-lg font-semibold text-slate-50">
                  {item.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {item.summary}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                {item.evidence}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
