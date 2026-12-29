import { test, expect } from '@playwright/test';
import axe from 'axe-core';

declare global {
  interface Window {
    axe: typeof axe;
  }
}

test('playground previews RTL with keyboard and accessible native controls', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'NG Core UI Playground' })).toBeVisible();
  const preview = page.getByRole('main');
  const toggle = page.getByRole('button', { name: 'Right-to-left preview' });
  await expect(preview).toHaveAttribute('dir', 'ltr');
  await page.keyboard.press('Tab');
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Space');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(preview).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(255, 255, 255)');

  await page.addScriptTag({ content: axe.source });
  const results = await page.evaluate(() => window.axe.run());
  expect(
    results.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) })),
  ).toEqual([]);
});
