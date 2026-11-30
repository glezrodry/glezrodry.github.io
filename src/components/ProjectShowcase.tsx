import { useState } from 'react';
import { ArrowUpRight, Eye, Github, Shield } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { getSafeExternalUrl } from '../utils/urlSecurity';

interface ProjectShowcaseProps {
  onPreviewProject: (project: ProjectItem) => void;
}

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'Todos (3)' },
  { id: 'fullstack', label: 'Full-Stack & APIs' },
  { id: 'frontend', label: 'Frontend & UI' },
  { id: 'privacy-pwa', label: 'Offline-First & PWA' },
];

export function ProjectShowcase({ onPreviewProject }: ProjectShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');

  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter));

  return (
    <section id="proyectos" className="border-b border-slate-800/70 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-sky-300">
              Repositorios en producción
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              Qué contienen estos proyectos
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              En lugar de listar requisitos genéricos, cada proyecto detalla el stack real, la arquitectura implementada y el problema concreto que resuelve en producción.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar proyectos por enfoque técnico"
            className="flex flex-wrap items-center gap-1 self-start rounded-xl border border-slate-800 bg-slate-900/75 p-1"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-sky-500 text-slate-950 font-semibold'
                      : 'text-slate-300 hover:text-slate-50'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 space-y-12">
          {visibleProjects.map((project) => {
            const safeLive = getSafeExternalUrl(project.liveUrl);
            const safeRepo = getSafeExternalUrl(project.repoUrl);

            return (
              <article
                key={project.id}
                className={`overflow-hidden rounded-2xl border bg-[#0D1526]/85 transition-colors ${
                  project.featured
                    ? 'border-sky-500/35'
                    : 'border-slate-800/90 hover:border-slate-700'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="border-b border-slate-800/80 lg:col-span-5 lg:border-b-0 lg:border-r">
                    <div className="relative h-full min-h-[240px] bg-slate-900">
                      <img
                        src={project.imagePath}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1526] via-transparent to-transparent opacity-70"
                      />
                      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 p-5">
                        <span className="font-mono text-xs text-slate-200 tabular-nums">
                          {project.hosting}
                        </span>
                        <button
                          type="button"
                          onClick={() => onPreviewProject(project)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/40 bg-[#080E1A]/90 px-3.5 py-2 text-xs font-semibold text-sky-200 hover:bg-sky-500 hover:text-slate-950 transition-colors whitespace-nowrap shrink-0"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Vista previa segura</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <span className="font-mono font-semibold text-sky-300 tabular-nums">
                        {project.order}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={
                          project.featured ? 'font-medium text-amber-300' : 'text-slate-300'
                        }
                      >
                        {project.statusLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.subtitle}</span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                      {project.about}
                    </p>

                    <div className="mt-6 border-t border-slate-800/80 pt-5">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Ventana técnica · Qué contiene este proyecto
                      </h4>
                      <dl className="mt-4 space-y-3.5">
                        {project.contains.map((row) => (
                          <div
                            key={row.area}
                            className="grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-4"
                          >
                            <dt className="font-mono text-xs font-medium text-sky-300 sm:col-span-4">
                              {row.area}
                            </dt>
                            <dd className="text-sm leading-relaxed text-slate-300 sm:col-span-8">
                              {row.details}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    <div className="mt-6 border-t border-slate-800/80 pt-5">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Diferencial de producto e ingeniería
                      </h4>
                      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-300">
                        {project.differentiators.map((diff) => (
                          <li key={diff} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sky-400"
                            />
                            <span>{diff}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 border-t border-slate-800/80 pt-5">
                      <p className="font-mono text-xs leading-relaxed text-slate-400">
                        {project.stackTokens.join(' · ')}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onPreviewProject(project)}
                          className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 transition-colors whitespace-nowrap shrink-0"
                        >
                          <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            {project.previewPolicy.allowIframeByDefault
                              ? 'Probar en visor seguro'
                              : 'Ver ficha protegida'}
                          </span>
                        </button>

                        <a
                          href={safeLive}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-200 hover:border-sky-400/50 hover:text-sky-200 transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>Abrir website</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>

                        <a
                          href={safeRepo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 px-4 py-2 text-xs font-medium text-slate-300 hover:border-slate-600 hover:text-slate-100 transition-colors whitespace-nowrap shrink-0"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Repositorio GitHub</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
