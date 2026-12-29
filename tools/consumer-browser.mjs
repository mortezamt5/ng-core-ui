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
      await page.getByRole('button', { name: 'Activate' }).click();
      await expect(page.getByText('Activated')).toBeVisible();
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
