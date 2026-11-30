/**
 * Read a CSS custom property from `:root` / `html.dark` for canvas and WebGL props.
 */
export function readThemeToken(name: string, fallback: string): string {
  if (typeof window === 'undefined') return fallback;
  const val = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return val || fallback;
}
