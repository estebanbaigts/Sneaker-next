import { describe, expect, it } from 'vitest';
import { MESSAGES } from './messages';
import { createTranslator, flattenMessages, interpolate } from './translate';
import type { Messages } from './types';

describe('interpolate', () => {
  it('replaces named placeholders and keeps unknown ones', () => {
    expect(interpolate('{a} and {b}', { a: 1 })).toBe('1 and {b}');
  });
});

describe('createTranslator', () => {
  const withPlural = {
    ...MESSAGES.en,
    cart: { items_one: '{count} item', items_other: '{count} items' },
  } as unknown as Messages;

  it('returns the message for a key', () => {
    const t = createTranslator('en', MESSAGES.en);
    expect(t('notFound.title')).toBe('Page not found');
  });

  it('interpolates parameters', () => {
    const t = createTranslator('fr', MESSAGES.fr);
    expect(t('meta.titleTemplate', { page: 'Boutique' })).toBe('Boutique — SNEAKER NEXT');
  });

  it('selects plural forms with the locale rules (French treats 0 as singular)', () => {
    const tEn = createTranslator('en', withPlural);
    const tFr = createTranslator('fr', withPlural);
    const key = 'cart.items' as Parameters<typeof tEn>[0];
    expect(tEn(key, { count: 0 })).toBe('0 items');
    expect(tEn(key, { count: 1 })).toBe('1 item');
    expect(tFr(key, { count: 0 })).toBe('0 item');
    expect(tFr(key, { count: 2 })).toBe('2 items');
  });

  it('falls back to the key when a message is missing', () => {
    const t = createTranslator('en', MESSAGES.en);
    expect(t('missing.key' as Parameters<typeof t>[0])).toBe('missing.key');
  });
});

describe('dictionaries', () => {
  const english = flattenMessages(MESSAGES.en);
  const french = flattenMessages(MESSAGES.fr);

  it('have exactly the same keys in every locale', () => {
    expect([...french.keys()].sort()).toEqual([...english.keys()].sort());
  });

  it('contain no empty message', () => {
    for (const table of [english, french]) {
      for (const [key, value] of table) expect(value.trim(), key).not.toBe('');
    }
  });

  it('use the same placeholders in every locale', () => {
    const placeholders = (text: string) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
    for (const [key, value] of english) {
      expect(placeholders(french.get(key) ?? ''), key).toEqual(placeholders(value));
    }
  });
});
