import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { URL } from 'node:url';

await import('@ng-core-ui/components');
const packedCss = await readFile(
  new URL(import.meta.resolve('@ng-core-ui/components/styles.css')),
  'utf8',
);
assert(packedCss.includes('--ui-surface:'));
const browser = 'dist/consumer/browser';
const cssFile = (await readdir(browser)).find((file) => /^styles.*\.css$/.test(file));
assert(cssFile, 'Angular did not emit a browser CSS bundle');
assert(
  (await readFile(join(browser, cssFile), 'utf8')).includes('--ui-surface:'),
  'Consumer CSS lost library tokens',
);
const markup = await readFile(join(browser, 'index.html'), 'utf8');
assert(
  markup.includes('<h1>NG Core UI packed consumer</h1>'),
  'Angular did not prerender the consumer',
);
assert(markup.includes('ngh='), 'Prerendered consumer is missing hydration annotations');
console.log(
  'Verified strict tarball install, APF import, compiled CSS and hydration-ready SSR output.',
);
