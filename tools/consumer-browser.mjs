import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { extname, join } from 'node:path';
import { chromium, expect } from '@playwright/test';

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
};

export async function verifyHydration(directory) {
  const files = new Map();
  for (const file of await readdir(directory)) {
    const type = mimeTypes[extname(file)];
    if (type) files.set('/' + file, { type, body: await readFile(join(directory, file)) });
  }
  files.set('/', files.get('/index.html'));

  const server = createServer((request, response) => {
    const file = files.get(request.url);
    if (!file) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, { 'Content-Type': file.type }).end(file.body);
  });

  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
    try {
      const page = await browser.newPage();
      const pageErrors = [];
      page.on('pageerror', (error) => pageErrors.push(error.message));
      page.on('console', (message) => {
        if (message.type() === 'error') pageErrors.push(message.text());
      });
      const response = await page.goto('http://127.0.0.1:' + server.address().port);
      assert(response?.ok());
      assert((await response.text()).includes('ngh='));
      await expect(page.locator('app-root[ngh]')).toHaveCount(0);
      const scope = page.getByRole('main');
      await expect(scope).toHaveAttribute('lang', 'fa-IR');
      await expect(scope).toHaveAttribute('dir', 'ltr');
      await expect(scope).toHaveCSS('background-color', 'rgb(255, 255, 255)');
      await expect(scope.locator('.brand-sample')).toHaveCSS('color', 'rgb(121, 33, 172)');
      const save = page.getByRole('button', { name: 'Save draft' });
      await expect(save).toHaveCSS('background-color', 'rgb(121, 33, 172)');
      await expect(save).toHaveCSS('border-radius', '4px');
      await expect(page.getByRole('button', { name: 'Unavailable' })).toBeDisabled();
      const draft = page.getByRole('textbox', { name: 'Draft' });
      await draft.fill('Changed');
      await page.getByRole('button', { name: 'Reset draft' }).click();
      await expect(draft).toHaveValue('Original');
      const grid = page.getByRole('button', { name: 'Grid' });
      await grid.press('Space');
      await expect(grid).toHaveAttribute('aria-pressed', 'true');
      await expect(page.getByRole('button', { name: 'List' })).toHaveAttribute(
        'aria-pressed',
        'false',
      );
      await save.press('Enter');
      await expect(page.locator('output')).toHaveText('save');
      await expect(save).toHaveAttribute('aria-busy', 'true');
      await expect(page.locator('ui-button [role=status]').first()).toHaveText('در حال بارگذاری…');
      await save.press('Enter');
      await expect(save).toBeFocused();
      await expect(page.locator('output')).toHaveText('save');
      const nativeStyles = await page.evaluate(() => {
        const { document, getComputedStyle } = globalThis;
        const heading = document.querySelector('h1');
        const button = document.querySelector('button');
        const frame = document.createElement('iframe');
        document.body.append(frame);
        const cleanDocument = frame.contentDocument;
        const cleanHeading = cleanDocument.body.appendChild(cleanDocument.createElement('h1'));
        const cleanButton = cleanDocument.body.appendChild(cleanDocument.createElement('button'));
        const headingKeys = ['font-size', 'font-weight', 'margin-block-start', 'margin-block-end'];
        const buttonKeys = ['border-top-style', 'font-size', 'padding-inline-start'];
        const compare = (element, clean, keys) =>
          keys.every(
            (key) =>
              getComputedStyle(element).getPropertyValue(key) ===
              frame.contentWindow.getComputedStyle(clean).getPropertyValue(key),
          );
        const result =
          compare(heading, cleanHeading, headingKeys) && compare(button, cleanButton, buttonKeys);
        frame.remove();
        return result;
      });
      assert(nativeStyles, 'Library CSS changed native document or form styles');

      await page.getByRole('button', { name: 'Activate' }).click();
      await expect(scope).toHaveAttribute('lang', 'en-US');
      await expect(scope).toHaveAttribute('dir', 'rtl');
      await expect(page.getByRole('img', { name: 'Back' }).locator('svg')).toHaveCSS(
        'transform',
        'matrix(-1, 0, 0, 1, 0, 0)',
      );
      await expect(scope).toHaveAttribute('data-ui-appearance', 'glass');
      await expect(page.getByText('No results.')).toBeVisible();
      await expect(scope).toHaveCSS('background-color', 'rgb(23, 23, 23)');
      await expect(scope.locator('.brand-sample')).toHaveCSS('color', 'rgb(121, 33, 172)');
      await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
      assert.deepEqual(pageErrors, []);
      console.log(
        'Verified browser hydration and zoneless interaction against the packed consumer.',
      );
    } finally {
      await browser.close();
    }
  } finally {
    server.close();
    await once(server, 'close');
  }
}
