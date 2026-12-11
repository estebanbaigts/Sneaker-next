import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderWithRouter } from '../test/renderWithRouter';

describe('localized routing', () => {
  it('redirects / to the saved language', async () => {
    window.localStorage.setItem('sneaker-next:locale', 'fr');
    const { router } = renderWithRouter('/');
    await waitFor(() => {
      expect(router.state.location.pathname).toBe('/fr');
    });
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Des sneakers pensées autour de leurs matières');
  });

  it('prefixes paths that have no locale', async () => {
    window.localStorage.setItem('sneaker-next:locale', 'en');
    const { router } = renderWithRouter('/unknown-page?x=1');
    await waitFor(() => {
      expect(router.state.location.pathname).toBe('/en/unknown-page');
    });
    expect(router.state.location.search).toBe('?x=1');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Page not found');
  });

  it('sets the document language and switches language on the same page', async () => {
    const user = userEvent.setup();
    const { router } = renderWithRouter('/en/some/page?color=navy');
    expect(document.documentElement.lang).toBe('en');

    const header = screen.getByRole('banner');
    const french = header.querySelector('a[hreflang="fr"]');
    expect(french).toHaveAttribute('href', '/fr/some/page?color=navy');
    if (!french) throw new Error('French link missing');
    await user.click(french);

    await waitFor(() => {
      expect(router.state.location.pathname).toBe('/fr/some/page');
    });
    expect(document.documentElement.lang).toBe('fr');
    expect(window.localStorage.getItem('sneaker-next:locale')).toBe('fr');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Page introuvable');
  });
});
