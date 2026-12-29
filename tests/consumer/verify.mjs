import assert from 'node:assert/strict';
import { access, readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { URL } from 'node:url';

// This standalone Node probe imports partial APF without the Angular linker.
await import('@angular/compiler');
const { UiCore, UiScope, provideUiCore } = await import('@ng-core-ui/components');
assert(UiCore && UiScope && provideUiCore);
const { UiButton, UiButtonGroup, UiButtonToggle, UiButtonToggleGroup } =
  await import('@ng-core-ui/components/button');
const { UiIcon, provideUiIcons } = await import('@ng-core-ui/components/icon');
const { provideUiIconCatalog } = await import('@ng-core-ui/components/icon/catalog');
assert(UiButton && UiButtonGroup && UiButtonToggle && UiButtonToggleGroup);
assert(UiIcon && provideUiIcons && provideUiIconCatalog);
for (const name of ['tailwindcss', '@spartan-ng/cli']) {
  await assert.rejects(access(join('node_modules', name)), { code: 'ENOENT' });
}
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
const scoped = markup.match(/<main\b[^>]+>/)?.[0];
assert(scoped, 'Prerendered consumer is missing the configured UI scope');
for (const attr of [
  'lang="fa-IR"',
  'dir="ltr"',
  'data-ui-color-theme="emerald"',
  'data-ui-appearance="material"',
]) {
  assert(scoped.includes(attr), 'Prerendered UI scope is missing ' + attr);
}
assert(markup.includes('فهرست خالی است.'));
assert.match(markup, /<button[^>]+type="submit"[^>]+name="action"[^>]+value="save"/);
assert.match(markup, /aria-pressed="true"[^>]*>.*?List/s);
assert.match(markup, /<svg[^>]+lucide-circle-check/);
const application = await Promise.all(
  (await readdir(browser))
    .filter((file) => file.endsWith('.js'))
    .map((file) => readFile(join(browser, file), 'utf8')),
);
assert(
  !application.some((file) => file.includes('zodiac-aquarius')),
  'Default icon import retained the full Lucide catalog',
);
console.log(
  'Verified strict tarball install, APF import, compiled CSS and hydration-ready SSR output.',
);
