import assert from 'node:assert/strict';
import { mkdir, readFile, readdir, stat } from 'node:fs/promises';
import { join, relative, resolve } from 'node:path';
import { pnpm } from './run.mjs';

const root = resolve(import.meta.dirname, '..');
const dist = join(root, 'dist/components');
const read = (file) => readFile(file, 'utf8');
const source = JSON.parse(await read(join(root, 'projects/components/package.json')));
const pkg = JSON.parse(await read(join(dist, 'package.json')));
const api = JSON.parse(await read(join(root, 'projects/components/public-api.json')));
assert.deepEqual(
  Object.keys(source.exports).sort(),
  Object.keys(api).sort(),
  'Review entry point changes',
);
assert.equal(pkg.name, '@ng-core-ui/components');
assert.equal(pkg.version, source.version);
assert.equal(pkg.type, 'module');
assert(!pkg.private && !pkg.scripts);
assert.deepEqual(
  Object.keys(pkg.exports).sort(),
  [...new Set([...Object.keys(source.exports), './package.json'])].sort(),
);
assert.deepEqual(pkg.sideEffects, ['./styles.css']);

async function exportedFile(target) {
  assert(typeof target === 'string' && target.startsWith('./'), 'Invalid export target: ' + target);
  const file = resolve(dist, target);
  assert(!relative(dist, file).startsWith('..'), 'Export escapes package: ' + target);
  assert((await stat(file)).isFile(), 'Missing package file: ' + target);
  return file;
}

for (const [name, specifier] of Object.entries(pkg.exports)) {
  assert(!name.includes('*') && !name.includes('internal'), 'Private export: ' + name);
  if (name === './styles.css' || name === './package.json') {
    await exportedFile(typeof specifier === 'string' ? specifier : specifier.default);
    continue;
  }

  assert(
    specifier.types?.endsWith('.d.ts') && specifier.default?.endsWith('.mjs'),
    'Invalid APF entry: ' + name,
  );
  for (const target of [specifier.types, specifier.default]) await exportedFile(target);
  const declarations = await read(join(dist, specifier.types));
  assert.equal(declarations.trim(), api[name], 'Review the public declarations for ' + name);
}

const secondaryManifests = Object.entries(pkg.exports)
  .filter(([name, entry]) => name !== '.' && entry.types)
  .map(([name]) => name.slice(2) + '/package.json');
const npmIgnore = (await read(join(dist, '.npmignore'))).split(/\r?\n/);
for (const manifest of secondaryManifests) {
  assert(npmIgnore.includes('/' + manifest), 'Secondary manifest must be excluded from tarball');
}

for (const file of await readdir(dist, { recursive: true, withFileTypes: true })) {
  if (!file.isFile()) continue;

  const path = join(file.parentPath, file.name);
  const allowed =
    /^(README\.md|\.npmignore|LICENSE[^/]*|THIRD_PARTY_NOTICES\.md|package\.json|styles\.css|fesm2022\/[^/]+\.mjs(?:\.map)?|types\/[^/]+\.d\.ts(?:\.map)?)$/;
  const packagePath = relative(dist, path).replaceAll('\\', '/');
  assert(
    allowed.test(packagePath) || secondaryManifests.includes(packagePath),
    'Unexpected file in package: ' + path,
  );
  if (file.name.endsWith('.d.ts') || file.name.endsWith('.mjs')) {
    const code = await read(path);
    assert(!code.includes('@ng-core-ui-internal/'), 'Internal alias in ' + path);
    if (file.name.endsWith('.d.ts')) {
      assert(
        !/@spartan-ng|@lucide\/angular|\b(?:Brn|Hlm)[A-Z]/.test(code),
        'Implementation type in ' + path,
      );
    }
  }
}

const spartanLicense = await read(join(root, 'projects/components/src/internal/spartan/LICENSE'));
assert.equal(
  await read(join(dist, 'LICENSE-LUCIDE')),
  await read(join(root, 'node_modules/@lucide/angular/LICENSE')),
);
const iconBundle = await read(join(dist, pkg.exports['./icon'].default));
assert(!/\bicons\s+as\b|@ng-core-ui\/components\/icon\/catalog/.test(iconBundle));
assert.equal(await read(join(dist, 'LICENSE')), spartanLicense);
assert((await read(join(dist, 'THIRD_PARTY_NOTICES.md'))).includes('Spartan'));
const rootBundle = await read(join(dist, pkg.exports['.'].default));
assert(
  !/@spartan-ng|@lucide\/angular|tailwindcss/.test(rootBundle),
  'Unexpected root runtime import',
);

assert.equal(pkg.exports['./styles.css'], './styles.css');
const css = await read(join(dist, 'styles.css'));
assert(css.includes('--ui-surface:') && css.includes('--ui-foreground:'));
assert(
  !/@source\b|@tailwind\b|@import\b|preflight/i.test(css),
  'CSS must be compiled and omit Preflight',
);
console.log('Verified APF exports, declarations, package files and compiled CSS.');

const command = process.argv[2] ?? 'verify';
if (command === 'release') {
  const tag = process.argv[3];
  assert(/^\d+\.\d+\.\d+$/.test(pkg.version), 'Expected a stable version');
  assert.equal(tag, 'v' + pkg.version, 'Release tag must match the package version');
  const changelog = await read(join(root, 'CHANGELOG.md'));
  const entry = changelog.split(/^## /m).find((section) => section.startsWith(pkg.version + '\n'));
  assert(
    entry
      ?.trim()
      .split('\n')
      .slice(1)
      .some((line) => line.startsWith('- ')),
    'Missing versioned changelog entry',
  );
} else if (command === 'pack') {
  const destination = join(root, 'dist/release');
  await mkdir(destination, { recursive: true });
  pnpm(['pack', '--pack-destination', destination], dist);
} else {
  assert.equal(command, 'verify', 'Unknown package operation');
}
