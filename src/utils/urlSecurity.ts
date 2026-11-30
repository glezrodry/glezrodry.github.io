const ALLOWED_PREVIEW_ORIGINS = new Set<string>([
  'https://reciboenregla.pages.dev',
  'https://treguaar.pages.dev',
  'https://cuidatope.pages.dev',
]);

export function validatePreviewUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') {
      return null;
    }
    if (!ALLOWED_PREVIEW_ORIGINS.has(parsed.origin)) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function getSafeExternalUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === 'https:' || parsed.protocol === 'mailto:') {
      return parsed.toString();
    }
    return '#';
  } catch {
    return '#';
  }
}
