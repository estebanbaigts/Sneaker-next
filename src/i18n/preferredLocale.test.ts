import { describe, expect, it } from 'vitest';
import { detectPreferredLocale, matchBrowserLocale, readStoredLocale, storeLocale } from './preferredLocale';

function memoryStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

describe('matchBrowserLocale', () => {
  it('matches by primary language subtag, in preference order', () => {
    expect(matchBrowserLocale(['de-DE', 'fr-CA', 'en-US'])).toBe('fr');
    expect(matchBrowserLocale(['es'])).toBeNull();
  });
});

describe('detectPreferredLocale', () => {
  it('prefers the stored choice over browser languages', () => {
    expect(detectPreferredLocale(memoryStorage({ 'sneaker-next:locale': 'fr' }), ['en-GB'])).toBe('fr');
  });

  it('falls back to browser languages, then English', () => {
    expect(detectPreferredLocale(memoryStorage(), ['fr-FR'])).toBe('fr');
    expect(detectPreferredLocale(memoryStorage(), ['ja'])).toBe('en');
  });

  it('ignores invalid stored values and storage failures', () => {
    expect(readStoredLocale(memoryStorage({ 'sneaker-next:locale': 'de' }))).toBeNull();
    const failing = {
      getItem: () => {
        throw new Error('blocked');
      },
    };
    expect(readStoredLocale(failing)).toBeNull();
  });

  it('round-trips the stored locale', () => {
    const storage = memoryStorage();
    storeLocale('fr', storage);
    expect(readStoredLocale(storage)).toBe('fr');
  });
});
