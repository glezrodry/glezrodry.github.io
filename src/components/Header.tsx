import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { getSafeExternalUrl } from '../utils/urlSecurity';
import { BrandMonogram } from './BrandMonogram';

export function Header() {
  const safeLinkedIn = getSafeExternalUrl(PROFILE.linkedinUrl);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#080E1A]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-slate-50 whitespace-nowrap shrink-0 hover:text-sky-300 transition-colors"
        >
          <BrandMonogram className="h-9 w-9 shrink-0" />
          <span>{PROFILE.name}</span>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          <a
            href="#proyectos"
            className="whitespace-nowrap shrink-0 hover:text-sky-300 transition-colors"
          >
            Proyectos
          </a>
          <a
            href="#capacidades"
            className="whitespace-nowrap shrink-0 hover:text-sky-300 transition-colors"
          >
            Capacidades
          </a>
          <a
            href="#seguridad"
            className="whitespace-nowrap shrink-0 hover:text-sky-300 transition-colors"
          >
            Seguridad
          </a>
          <a
            href="#contacto"
            className="whitespace-nowrap shrink-0 hover:text-sky-300 transition-colors"
          >
            Contacto
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href={safeLinkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 transition-colors whitespace-nowrap shrink-0"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
