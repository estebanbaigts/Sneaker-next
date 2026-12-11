export const LOCALES = ['en', 'fr'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

interface LocaleMeta {
  /** Native language name, shown in the language switcher. */
  label: string;
  /** BCP 47 tag used for Intl formatting (EUR pricing in both locales). */
  intl: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: { label: 'English', intl: 'en-IE' },
  fr: { label: 'Français', intl: 'fr-FR' },
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}
