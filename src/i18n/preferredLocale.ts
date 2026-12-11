import { DEFAULT_LOCALE, isLocale, type Locale } from './locales';

const STORAGE_KEY = 'sneaker-next:locale';

export function readStoredLocale(storage: Pick<Storage, 'getItem'> | undefined = safeLocalStorage()): Locale | null {
  try {
    const value = storage?.getItem(STORAGE_KEY);
    return isLocale(value) ? value : null;
  } catch {
    return null;
  }
}

export function storeLocale(locale: Locale, storage: Pick<Storage, 'setItem'> | undefined = safeLocalStorage()) {
  try {
    storage?.setItem(STORAGE_KEY, locale);
  } catch {
    // Storage can be unavailable (private mode, quota). The URL remains the source of truth.
  }
}

/** First supported language among the browser preferences, by primary subtag. */
export function matchBrowserLocale(languages: readonly string[]): Locale | null {
  for (const tag of languages) {
    const primary = tag.toLowerCase().split('-')[0];
    if (isLocale(primary)) return primary;
  }
  return null;
}

/** Saved choice first, then browser languages, then the default locale. */
export function detectPreferredLocale(
  storage?: Pick<Storage, 'getItem'>,
  languages: readonly string[] = typeof navigator === 'undefined' ? [] : navigator.languages,
): Locale {
  return readStoredLocale(storage) ?? matchBrowserLocale(languages) ?? DEFAULT_LOCALE;
}

function safeLocalStorage(): Storage | undefined {
  try {
    return typeof window === 'undefined' ? undefined : window.localStorage;
  } catch {
    return undefined;
  }
}
