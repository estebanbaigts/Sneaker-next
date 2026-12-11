import { expect, test } from './fixtures';

test.describe('bilingual routing', () => {
  test('redirects / to the browser language', async ({ browser }) => {
    const context = await browser.newContext({ locale: 'fr-FR' });
    const page = await context.newPage();
    await page.goto('/');
    await expect(page).toHaveURL(/\/fr$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    await context.close();
  });

  test('switches language on the same page and remembers the choice', async ({ page }) => {
    await page.goto('/en');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/built around their materials/i);

    await page.getByRole('banner').getByRole('link', { name: /Français/ }).click();
    await expect(page).toHaveURL(/\/fr$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/pensées autour de leurs matières/i);

    await page.goto('/');
    await expect(page).toHaveURL(/\/fr$/);
  });

  test('shows a localized 404 page', async ({ page }) => {
    await page.goto('/fr/nope');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page introuvable');
    await expect(page).toHaveTitle('Page introuvable — SNEAKER NEXT');
  });
});
