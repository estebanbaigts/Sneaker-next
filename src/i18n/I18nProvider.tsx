import { useEffect, useMemo, type ReactNode } from 'react';
import { formatPrice } from './format';
import { I18nContext, type I18nValue } from './I18nContext';
import type { Locale } from './locales';
import { MESSAGES } from './messages';
import { localizePath } from './paths';
import { storeLocale } from './preferredLocale';
import { createTranslator } from './translate';

interface I18nProviderProps {
  locale: Locale;
  children: ReactNode;
}

export function I18nProvider({ locale, children }: I18nProviderProps) {
  const value = useMemo<I18nValue>(
    () => ({
      locale,
      t: createTranslator(locale, MESSAGES[locale]),
      formatPrice: (amount) => formatPrice(locale, amount),
      path: (to) => localizePath(locale, to),
    }),
    [locale],
  );

  useEffect(() => {
    document.documentElement.lang = locale;
    storeLocale(locale);
  }, [locale]);

  return <I18nContext value={value}>{children}</I18nContext>;
}
