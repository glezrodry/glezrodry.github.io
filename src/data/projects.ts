import type { ProjectItem } from '../types/portfolio';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'recibo-en-regla',
    order: '01',
    title: 'ReciboEnRegla',
    subtitle: 'Auditoría de recibos de sueldo, paritarias e indemnizaciones',
    featured: true,
    categories: ['frontend', 'privacy-pwa'],
    repoUrl: 'https://github.com/glezrodry/recibo-en-regla',
    liveUrl: 'https://reciboenregla.pages.dev/',
    hosting: 'Cloudflare Pages',
    statusLabel: 'Proyecto Destacado · Producción',
    imagePath: '/src/assets/images/recibo_en_regla_audit_1796057310285.jpg',
    imageAlt: 'Recibo de sueldo auditado bajo lente digital con verificación de ítems y sello de privacidad local',
    about:
      'PWA ciudadana de código abierto para auditar recibos de sueldo frente a 13 convenios paritarios vigentes, simular liquidaciones finales (LCT 20.744, Ley 27.742 y Ley 27.802) y medir el salario real contra el IPC del INDEC sin subir datos sensibles a servidores externos.',
    contains: [
      {
        area: 'Frontend & UI',
        details:
          'Contiene arquitectura modular en Svelte 5 (Runes .svelte.ts) + TypeScript strict y Vite 8; diseño mobile-first con Tailwind CSS v4 (BottomTabBar móvil, TopBar escritorio y tipografía tabular).',
      },
      {
        area: 'Precisión & OCR local',
        details:
          'Implementa decimal.js (20 dígitos, ROUND_HALF_UP) para evitar errores de coma flotante y carga diferida de pdfjs-dist (coordenadas Y/X), tesseract.js (OCR en español) y jspdf 100% en navegador.',
      },
      {
        area: 'APIs, Datos & Offline',
        details:
          'Integra API pública del IPC INDEC (datos.gob.ar) con AbortController (4,5s), Stale-While-Revalidate y fallback local; historial persistente en IndexedDB vía Dexie.js y validación Valibot para nuevos convenios JSON.',
      },
      {
        area: 'Testing & PWA',
        details:
          'Incluye 7 suites de tests automatizados en Vitest (Art. 245, Vizzoti 67%, período de prueba, IPC y parser argentino), chequeo estricto tsc --noEmit y precaché Workbox multiplataforma.',
      },
    ],
    stackTokens: [
      'TypeScript',
      'Svelte 5',
      'Vite 8',
      'Tailwind CSS v4',
      'Dexie.js',
      'decimal.js',
      'Valibot',
      'pdfjs-dist',
      'tesseract.js',
      'jsPDF',
      'Vitest',
      'PWA Workbox',
    ],
    differentiators: [
      'Zero-Server / Costo $0: lectura de PDF, OCR de fotos y exportación corren en el dispositivo sin enviar CUIL ni recibos a terceros.',
      'Flujo conectado anti-errores: convierte neto a bruto contra 13 CCT reales y transfiere la MRMNVH y régimen indemnizatorio (Art. 245 o Fondo UOCRA) directamente al simulador.',
    ],
    previewPolicy: {
      allowIframeByDefault: true,
      policySummary:
        'Carga en iframe aislado con sandbox estricto, credentialless y sin referrer.',
    },
  },
  {
    id: 'tregua-ar',
    order: '02',
    title: 'TreguaAR',
    subtitle: 'Diagnóstico en vivo y reestructurador de deuda familiar (BCRA)',
    featured: false,
    categories: ['fullstack', 'frontend'],
    repoUrl: 'https://github.com/glezrodry/tregua-ar',
    liveUrl: 'https://treguaar.pages.dev/',
    hosting: 'Cloudflare Pages',
    statusLabel: 'Full-Stack · Producción',
    imagePath: '/src/assets/images/tregua_ar_relief_1796057310589.jpg',
    imageAlt: 'Tarjetas y líneas financieras desordenadas transformándose en un puente claro de salida de deuda',
    about:
      'Herramienta gratuita y sin registro que consulta en vivo la Central de Deudores del BCRA, separa bancos tradicionales frente a billeteras y fintechs (PNFC), analiza resúmenes PDF en el navegador y arma un plan de cancelación mes a mes.',
    contains: [
      {
        area: 'Frontend & Accesibilidad',
        details:
          'Contiene React 19 + TypeScript + TanStack React Query v5, componentes accesibles con react-aria-components, Tailwind CSS v4 mobile-first y lectura/generación local de PDF (pdfjs-dist en Web Worker + jspdf lazy).',
      },
      {
        area: 'Backend & APIs',
        details:
          'Implementa servidor Express + tsx como proxy REST stateless sin logs hacia api.bcra.gob.ar (Central de Deudores v1.0 y Estadísticas Monetarias v4.0), con caché en RAM de 15 min para tasas anónimas y fallback cliente.',
      },
      {
        area: 'Seguridad & Validación',
        details:
          'Aplica validación de CUIT/CUIL/CDI por Módulo 11, esquemas Zod en tiempo de ejecución para payloads del BCRA, rate limiting por IP, timeout de 5,5s y cabeceras Referrer-Policy: no-referrer y Cache-Control: no-store.',
      },
      {
        area: 'Motor Financiero & Tests',
        details:
          'Simulador determinístico con estrategias Avalancha, Bola de Nieve e Híbrida, cálculo de trampa del pago mínimo, alertas Art. 2538 CCCN y 11 pruebas unitarias en Vitest + tsc --noEmit.',
      },
    ],
    stackTokens: [
      'TypeScript',
      'React 19',
      'Express',
      'TanStack Query',
      'React Aria',
      'Zod',
      'Tailwind CSS v4',
      'pdfjs-dist',
      'jsPDF',
      'Vitest',
      'PWA',
    ],
    differentiators: [
      'Privacidad radical sin captura de leads: a diferencia de burós privados, no solicita teléfono ni email y borra toda la sesión de memoria en un clic.',
      'Escudo legal accionable: separa mora bancaria frente a PNFC, compara tasas contra el tope orientativo del Art. 16 Ley 25.065 y genera 4 notas formales listas en PDF.',
    ],
    previewPolicy: {
      allowIframeByDefault: true,
      policySummary:
        'Carga en iframe aislado con sandbox estricto, credentialless y sin referrer.',
    },
  },
  {
    id: 'cuida-tope',
    order: '03',
    title: 'CuidaTope',
    subtitle: 'Autocontrol QR ARCA y Monotributo 100% Offline',
    featured: false,
    categories: ['frontend', 'privacy-pwa'],
    repoUrl: 'https://github.com/glezrodry/cuidatope',
    liveUrl: 'https://cuidatope.pages.dev/',
    hosting: 'Cloudflare Pages',
    statusLabel: 'Offline-First · Producción',
    imagePath: '/src/assets/images/cuida_tope_invoice_guard_1796057311056.jpg',
    imageAlt: 'Factura electrónica escaneada por QR junto a un medidor de tope anual evitando superar el límite',
    about:
      'PWA 100% offline para monotributistas y microPyMEs que controla facturación sin entregar Clave Fiscal ni subir datos a servidores. Escanea QR RG 4892 por cámara, imagen o PDF e importa CSV oficial para calcular la ventana móvil real de 365 días.',
    contains: [
      {
        area: 'Frontend & WebAssembly',
        details:
          'Contiene Svelte 5 (Runes) + TypeScript strict + Tailwind CSS v4 (modo claro/oscuro, vista gráfica SVG o tabla WCAG 2.2), escáner en vivo vía MediaDevices.getUserMedia, BarcodeDetector y fallback WASM (zxing-wasm).',
      },
      {
        area: 'Almacenamiento & Cripto',
        details:
          'Implementa IndexedDB con Dexie v4 (clave única de deduplicación &dedupKey y transacciones atómicas), navigator.storage.persist() y bloqueo opcional con PIN local mediante Web Crypto API (PBKDF2 + SHA-256, 100k iteraciones).',
      },
      {
        area: 'Motor Fiscal & Validación',
        details:
          'Valida payloads Base64/JSON QR RG 4892 con Valibot y CUIT por Módulo 11; calcula acumulado móvil de 365 días descontando Notas de Crédito, anualización proporcional, IPC/IIBB y alertas 40%/80% anti-recategorización de oficio.',
      },
      {
        area: 'Blindaje & Deploy Estático',
        details:
          'Empaquetado con vite-plugin-pwa (precacheo de binarios .wasm) y cabeceras estrictas en Cloudflare Pages: CSP connect-src \'self\', Permissions-Policy: camera=(self), HSTS y X-Frame-Options: DENY.',
      },
    ],
    stackTokens: [
      'TypeScript',
      'Svelte 5',
      'Vite 8',
      'Dexie v4',
      'zxing-wasm',
      'Web Crypto API',
      'Valibot',
      'pdfjs-dist',
      'Tailwind CSS v4',
      'PWA Workbox',
    ],
    differentiators: [
      'Privacidad verificable por CSP (connect-src \'self\'): funciona incluso en modo avión sin enviar facturación ni Clave Fiscal a ningún backend.',
      'Decisión preventiva antes de emitir: simula el impacto de cada comprobante nuevo, calcula cuándo vencen facturas de hace 365 días y vigila acreditaciones en billeteras virtuales.',
    ],
    previewPolicy: {
      allowIframeByDefault: false,
      policySummary:
        'Aplica X-Frame-Options: DENY en producción como medida de seguridad antifraude; se muestra ficha visual protegida y enlace directo HTTPS.',
    },
  },
];
