import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Monitor,
  ShieldCheck,
  Smartphone,
  Tablet,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { getSafeExternalUrl, validatePreviewUrl } from '../utils/urlSecurity';

type ViewportMode = 'desktop' | 'tablet' | 'mobile';
type RenderMode = 'iframe' | 'card';

interface SecurePreviewModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const VIEWPORT_WIDTHS: Record<ViewportMode, string> = {
  desktop: 'w-full',
  tablet: 'w-full max-w-[768px]',
  mobile: 'w-full max-w-[390px]',
};

export function SecurePreviewModal({ project, onClose }: SecurePreviewModalProps) {
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [renderMode, setRenderMode] = useState<RenderMode>('iframe');

  useEffect(() => {
    if (!project) return;
    setViewport('desktop');
    setRenderMode(project.previewPolicy.allowIframeByDefault ? 'iframe' : 'card');
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const validatedPreviewUrl = validatePreviewUrl(project.liveUrl);
  const safeExternalUrl = getSafeExternalUrl(project.liveUrl);
  const safeRepoUrl = getSafeExternalUrl(project.repoUrl);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-3 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0B1221] shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-sky-300">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="font-mono truncate">{project.liveUrl}</span>
            </div>
            <h2
              id="preview-modal-title"
              className="font-display truncate text-base font-semibold text-slate-50 sm:text-lg"
            >
              {project.title} — Vista previa aislada
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Selector de tamaño de pantalla"
              className="hidden sm:flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900/90 p-1"
            >
              <button
                type="button"
                onClick={() => setViewport('desktop')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  viewport === 'desktop'
                    ? 'bg-sky-500 text-slate-950'
                    : 'text-slate-300 hover:text-slate-100'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setViewport('tablet')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  viewport === 'tablet'
                    ? 'bg-sky-500 text-slate-950'
                    : 'text-slate-300 hover:text-slate-100'
                }`}
              >
                <Tablet className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tablet</span>
              </button>
              <button
                type="button"
                onClick={() => setViewport('mobile')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  viewport === 'mobile'
                    ? 'bg-sky-500 text-slate-950'
                    : 'text-slate-300 hover:text-slate-100'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Móvil</span>
              </button>
            </div>

            <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900/90 p-1">
              <button
                type="button"
                onClick={() => setRenderMode('iframe')}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  renderMode === 'iframe'
                    ? 'bg-slate-700 text-slate-50'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Iframe seguro
              </button>
              <button
                type="button"
                onClick={() => setRenderMode('card')}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  renderMode === 'card'
                    ? 'bg-slate-700 text-slate-50'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Ficha protegida
              </button>
            </div>

            <a
              href={safeExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Abrir web</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar vista previa"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:border-slate-500 hover:text-slate-50 transition-colors shrink-0"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="border-b border-slate-800/80 bg-slate-900/50 px-4 py-2 text-xs text-slate-400 sm:px-6 flex flex-wrap items-center justify-between gap-2">
          <span>{project.previewPolicy.policySummary}</span>
          <span className="font-mono text-[11px] text-slate-400">
            sandbox · credentialless · referrerPolicy=&quot;no-referrer&quot;
          </span>
        </div>

        <div className="flex flex-1 items-center justify-center overflow-auto bg-[#060A14] p-3 sm:p-5">
          {renderMode === 'iframe' && validatedPreviewUrl ? (
            <div
              className={`h-full ${VIEWPORT_WIDTHS[viewport]} overflow-hidden rounded-xl border border-slate-800 bg-white transition-all duration-200`}
            >
              <iframe
                src={validatedPreviewUrl}
                title={`Vista previa segura de ${project.title}`}
                sandbox="allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox"
                referrerPolicy="no-referrer"
                loading="lazy"
                allow="camera 'none'; microphone 'none'; geolocation 'none'; payment 'none'; fullscreen 'none'"
                {...({ credentialless: '' } as Record<string, string>)}
                className="h-full w-full border-0"
              />
            </div>
          ) : (
            <div className="w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-800 bg-[#0F172A]">
              <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-800 bg-slate-900">
                <img
                  src={project.imagePath}
                  alt={project.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8">
                <p className="font-mono text-xs text-amber-300">
                  {project.previewPolicy.allowIframeByDefault
                    ? 'Vista de respaldo activada'
                    : 'Cabecera X-Frame-Options: DENY activa en origen'}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-slate-50">
                  {project.title} — {project.subtitle}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {project.about}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={safeExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors"
                  >
                    <span>Abrir aplicación en nueva pestaña</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={safeRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 hover:border-sky-400/50 transition-colors"
                  >
                    <span>Ver código en GitHub</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
