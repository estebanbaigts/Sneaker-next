import { isLocale, type Locale } from './locales';

/** Prefixes an app path (starting with "/") with the locale segment. */
export function localizePath(locale: Locale, path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return normalized === '/' ? `/${locale}` : `/${locale}${normalized}`;
}

/**
 * Returns the same location in another locale, keeping the rest of the path,
 * the query string and the hash. Paths without a locale segment are prefixed.
 */
export function switchLocaleInPath(target: Locale, pathname: string, search = '', hash = ''): string {
  const segments = pathname.split('/').filter(Boolean);
  if (isLocale(segments[0])) segments.shift();
  const rest = segments.length > 0 ? `/${segments.join('/')}` : '/';
  return `${localizePath(target, rest)}${search}${hash}`;
}
