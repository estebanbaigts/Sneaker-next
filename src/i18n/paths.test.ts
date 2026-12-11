import { describe, expect, it } from 'vitest';
import { localizePath, switchLocaleInPath } from './paths';

describe('localizePath', () => {
  it('prefixes app paths with the locale', () => {
    expect(localizePath('fr', '/')).toBe('/fr');
    expect(localizePath('en', '/shop')).toBe('/en/shop');
    expect(localizePath('en', 'shop')).toBe('/en/shop');
  });
});

describe('switchLocaleInPath', () => {
  it('swaps the locale and keeps path, query and hash', () => {
    expect(switchLocaleInPath('fr', '/en/product/meridian', '?color=navy', '#details')).toBe(
      '/fr/product/meridian?color=navy#details',
    );
  });

  it('prefixes paths without a locale', () => {
    expect(switchLocaleInPath('en', '/shop')).toBe('/en/shop');
    expect(switchLocaleInPath('fr', '/')).toBe('/fr');
  });
});
