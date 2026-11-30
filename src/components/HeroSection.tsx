import { ArrowDown, ArrowUpRight, Github } from 'lucide-react';
import { HERO_VISUAL, PROFILE } from '../data/profile';
import { getSafeExternalUrl } from '../utils/urlSecurity';

const HERO_STATS = [
  { value: 'React 19 · Svelte 5 · Express', label: 'Arquitectura multi-framework' },
  { value: 'Frontend · Backend · Offline-First', label: 'Criterio Full-Stack en producción' },
  { value: 'Agentic AI', label: 'Adaptación ágil a cualquier lenguaje o stack' },
];

export function HeroSection() {
  const safeGithub = getSafeExternalUrl(PROFILE.githubUrl);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-800/70 hopecore-horizon"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-sky-300/90">
              <span>{PROFILE.roleTitle}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-slate-300">{PROFILE.targetRoles}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-slate-400">{PROFILE.locationLabel}</span>
            </div>

            <h1
              className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              {PROFILE.heroHeadline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-[17px]">
              {PROFILE.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#proyectos"
                className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Ver 3 proyectos en producción</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={safeGithub}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/70 px-5 py-2.5 text-sm font-medium text-slate-200 hover:border-sky-400/50 hover:text-sky-200 transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>GitHub @{PROFILE.githubUsername}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-900/70">
              <img
                src={HERO_VISUAL.imagePath}
                alt={HERO_VISUAL.imageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080E1A]/85 via-[#080E1A]/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-mono text-xs text-sky-300 tabular-nums">
                  {PROFILE.repoName}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-100">
                  Ingeniería web orientada a resultados, cálculo determinístico y experiencia de usuario.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-slate-800/80 pt-8 sm:grid-cols-3">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <p className="font-mono text-sm font-semibold text-sky-300 tabular-nums">
                {stat.value}
              </p>
              <p className="text-sm text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
