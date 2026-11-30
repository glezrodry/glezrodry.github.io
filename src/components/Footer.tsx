import { ArrowUpRight, Github } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { getSafeExternalUrl } from '../utils/urlSecurity';

export function Footer() {
  const safeLinkedIn = getSafeExternalUrl(PROFILE.linkedinUrl);
  const safeGithub = getSafeExternalUrl(PROFILE.githubUrl);

  return (
    <footer id="contacto" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 rounded-2xl border border-slate-800/90 bg-[#0D1526]/80 p-8 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-sky-300">
              Contacto directo
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-50">
              ¿Buscás sumar un perfil Full-Stack adaptable?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Disponible para roles Frontend, Backend y Full-Stack Web. Escribime por LinkedIn o revisá el código fuente completo en GitHub.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={safeLinkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Conectar en LinkedIn</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={safeGithub}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-200 hover:border-sky-400/50 transition-colors whitespace-nowrap shrink-0"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>@{PROFILE.githubUsername}</span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.repoName}
          </p>
          <div className="flex items-center gap-4">
            <a
              href={safeGithub}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-300 transition-colors"
            >
              GitHub
            </a>
            <span aria-hidden="true" className="text-slate-700">·</span>
            <a
              href={safeLinkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-300 transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
