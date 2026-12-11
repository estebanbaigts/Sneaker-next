import { describe, expect, it } from 'vitest';
import { formatPrice } from './format';

const normalizeSpaces = (text: string) => text.replace(/\s/g, ' ');

describe('formatPrice', () => {
  it('formats euro cents per locale', () => {
    expect(formatPrice('en', 16500)).toBe('€165');
    expect(normalizeSpaces(formatPrice('fr', 16500))).toBe('165 €');
  });

  it('keeps cents when the amount is not whole', () => {
    expect(formatPrice('en', 1999)).toBe('€19.99');
    expect(normalizeSpaces(formatPrice('fr', 1999))).toBe('19,99 €');
  });
});
