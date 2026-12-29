import { test, expect } from '@playwright/test';
import axe from 'axe-core';

declare global {
  interface Window {
    axe: typeof axe;
  }
}

test('switches direction with the keyboard and keeps locale independent', async ({ page }) => {
  await page.goto('/');
  const preview = page.getByRole('main');
  const toggle = page.getByRole('button', { name: 'Right-to-left preview' });
  await expect(preview).toHaveAttribute('dir', 'ltr');
  await page.keyboard.press('Tab');
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Space');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(preview).toHaveAttribute('dir', 'rtl');
  await expect(preview).toHaveAttribute('lang', 'en-US');
  await page.getByLabel('Locale').selectOption('fa-IR');
  await expect(preview).toHaveAttribute('lang', 'fa-IR');
  await expect(page.getByText('نتیجه‌ای یافت نشد.')).toBeVisible();
  await toggle.click();
  await expect(preview).toHaveAttribute('dir', 'ltr');
  await expect(preview).toHaveAttribute('lang', 'fa-IR');
});

test('applies each preset and switches colors, mode and density independently', async ({
  page,
}) => {
  await page.goto('/');
  const surface = page.getByRole('region', { name: 'Design system preview' });
  const primary = surface.getByText('Primary', { exact: true });
  const appearance = page.getByLabel('Appearance');

  await expect(surface).toHaveCSS('border-radius', '8px');
  await expect(surface).toHaveCSS('box-shadow', 'none');
  await appearance.selectOption('material');
  await expect(surface).toHaveCSS('border-radius', '6px');
  await expect(surface).not.toHaveCSS('box-shadow', 'none');
  await appearance.selectOption('raised');
  await expect(surface).toHaveCSS('border-radius', '12px');
  await expect(surface).toHaveCSS('box-shadow', /0px 4px 0px/);
  await appearance.selectOption('glass');
  await expect(surface).toHaveCSS('backdrop-filter', 'blur(12px)');
  await appearance.selectOption('minimal');
  await expect(surface).toHaveCSS('border-radius', '0px');
  await expect(surface).toHaveCSS('box-shadow', 'none');

  await expect(primary).toHaveCSS('background-color', 'rgb(29, 78, 216)');
  const theme = page.getByLabel('Color theme');
  for (const [label, color] of [
    ['Emerald', 'rgb(4, 120, 87)'],
    ['Violet', 'rgb(109, 40, 217)'],
    ['Orange', 'rgb(154, 52, 18)'],
    ['Slate', 'rgb(51, 65, 85)'],
    ['Custom', 'rgb(134, 30, 80)'],
  ]) {
    await theme.selectOption({ label });
    await expect(primary).toHaveCSS('background-color', color);
  }

  await page.getByRole('button', { name: 'Dark mode' }).click();
  await expect(primary).toHaveCSS('background-color', 'rgb(245, 173, 222)');
  await theme.selectOption({ label: 'Blue' });
  await expect(primary).toHaveCSS('background-color', 'rgb(147, 197, 253)');
  await page.getByLabel('Density').selectOption('compact');
  await expect(page.getByRole('button', { name: 'Open overlay' })).toHaveCSS('min-height', '32px');
  await expect(surface).toHaveCSS('border-radius', '0px');
});

test('themes a detached Spartan overlay and preserves keyboard focus', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Right-to-left preview' }).click();
  await page.getByLabel('Appearance').selectOption('raised');
  await page.getByLabel('Color theme').selectOption({ label: 'Custom' });
  await page.getByLabel('Locale').selectOption('fa-IR');
  const trigger = page.getByRole('button', { name: 'Open overlay' });
  await trigger.focus();
  await page.keyboard.press('Enter');

  const dialog = page.getByRole('dialog', { name: 'Overlay preview' });
  const mode = dialog.getByRole('button', { name: 'Toggle overlay mode' });
  await expect(mode).toBeFocused();
  await expect(page.locator('.cdk-overlay-container').getByRole('dialog')).toBeVisible();
  await expect(dialog).toHaveAttribute('dir', 'rtl');
  await expect(dialog).toHaveAttribute('lang', 'fa-IR');
  await expect(dialog).toHaveCSS('direction', 'rtl');
  await expect(dialog).toHaveCSS('border-radius', '12px');
  await expect(dialog).toHaveCSS('--ui-primary', '#861e50');

  const triggerBox = (await trigger.boundingBox())!;
  const dialogBox = (await dialog.boundingBox())!;
  expect(Math.abs(triggerBox.x + triggerBox.width - dialogBox.x - dialogBox.width)).toBeLessThan(3);

  await mode.click();
  await expect(dialog).toHaveCSS('--ui-primary', '#f5adde');
  await expect(dialog).toHaveAttribute('data-ui-theme', 'dark');
  await dialog.getByRole('button', { name: 'Toggle overlay direction' }).click();
  await expect(dialog).toHaveCSS('direction', 'ltr');
  await expect(dialog.getByRole('button', { name: 'بستن' })).toBeVisible();

  await page.addScriptTag({ content: axe.source });
  const results = await page.evaluate(() => window.axe.run());
  expect(
    results.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) })),
  ).toEqual([]);

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();

  await page.keyboard.press('Enter');
  await expect(dialog).toHaveCSS('direction', 'ltr');
  const reopenedTrigger = (await trigger.boundingBox())!;
  const reopenedDialog = (await dialog.boundingBox())!;
  expect(Math.abs(reopenedTrigger.x - reopenedDialog.x)).toBeLessThan(3);
  await page.keyboard.press('Escape');
});
