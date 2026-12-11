import { LOCALE_META, type Locale } from './locales';

const CURRENCY = 'EUR';

/** Formats an amount expressed in euro cents. Whole amounts are shown without decimals. */
export function formatPrice(locale: Locale, amountInCents: number): string {
  const whole = amountInCents % 100 === 0;
  return new Intl.NumberFormat(LOCALE_META[locale].intl, {
    style: 'currency',
    currency: CURRENCY,
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  }).format(amountInCents / 100);
}
