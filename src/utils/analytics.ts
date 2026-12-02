declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type CtaLocation = 'hero' | 'sticky' | 'other';

export function trackCtaClick(location: CtaLocation): void {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'cta_click', { location });
    }
  } catch {
    // Ignore analytics errors when blocked by client extensions
  }
}
