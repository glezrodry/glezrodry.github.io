const SECURITY_CONTROLS = [
  {
    control: 'sandbox estricto',
    detail:
      'Habilita scripts y formularios aislados sin combinar allow-same-origin, impidiendo que el contenido embebido acceda al DOM o almacenamiento del portfolio.',
  },
  {
    control: 'credentialless',
    detail:
      'Aísla la petición en una partición temporal sin enviar cookies, sesiones ni credenciales del navegador hacia los sitios embebidos.',
  },
  {
    control: 'CSP frame-src + Allowlist',
    detail:
      'Lista blanca explícita de orígenes HTTPS autorizados tanto en la política CSP del documento como en validación programática previa.',
  },
  {
    control: 'referrerPolicy & Permissions',
    detail:
      'Política no-referrer para evitar fuga de URLs, carga diferida bajo demanda (lazy) y bloqueo por defecto de cámara, micrófono, geolocalización y pagos.',
  },
];

export function SecurityArchitectureSection() {
  return (
    <section id="seguridad" className="border-b border-slate-800/70 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-sky-300">
              Seguridad y Privacidad
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Visor integrado bajo principio de mínimo privilegio
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Para evaluar las aplicaciones sin salir del portfolio, el visor embebido aplica aislamiento por origen opaco, carga diferida para no penalizar el rendimiento inicial y respeto automático por cabeceras restrictivas como{' '}
              <span className="font-mono text-xs text-slate-200">X-Frame-Options: DENY</span>{' '}
              en CuidaTope.
            </p>
          </div>

          <div className="lg:col-span-7">
            <dl className="divide-y divide-slate-800/80 border-y border-slate-800/80">
              {SECURITY_CONTROLS.map((item) => (
                <div
                  key={item.control}
                  className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="font-mono text-xs font-medium text-sky-300 sm:col-span-4">
                    {item.control}
                  </dt>
                  <dd className="text-sm leading-relaxed text-slate-300 sm:col-span-8">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
