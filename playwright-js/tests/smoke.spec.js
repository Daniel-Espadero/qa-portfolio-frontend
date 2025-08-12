// tests/smoke.spec.js
import { test, expect } from '@playwright/test';

test('smoke: home → shop → add → cart toont (sub)totaal', async ({ page }) => {
  await page.goto('/');

  // naar shop/catalogus (pas tekst aan als jouw UI anders heet)
  await page.getByRole('link', { name: /shop|winkel|catalog/i }).first().click();

  // eerste product toevoegen
  await page.getByRole('button', { name: /add to cart|in winkelmand|in winkelwagen|voeg toe/i })
            .first().click();

  // naar cart/winkelmand
  await page.getByRole('link', { name: /cart|winkelmand|winkelwagen/i }).click();

  // (sub)totaal zichtbaar
  await expect(page.getByText(/subtotal|subtotaal|totaal/i)).toBeVisible();
});