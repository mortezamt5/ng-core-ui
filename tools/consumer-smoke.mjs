import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pnpm } from './run.mjs';

const root = resolve(import.meta.dirname, '..');
const source = join(root, 'tests/consumer');
const manifest = JSON.parse(await readFile(join(source, 'package.json'), 'utf8'));
const packageName = '@ng-core-ui/components';
const built = JSON.parse(await readFile(join(root, 'dist/components/package.json'), 'utf8'));
const args = process.argv.slice(2);
const explicitTarball = args.find((arg) => !arg.startsWith('--'));
const work = join(root, '.cache');
await mkdir(work, { recursive: true });
const app = await mkdtemp(join(work, 'consumer-'));

try {
  await cp(source, app, { recursive: true });
  const tarball = explicitTarball
    ? resolve(explicitTarball)
    : join(app, 'ng-core-ui-components-' + built.version + '.tgz');
  if (!explicitTarball) pnpm(['pack', '--pack-destination', app], join(root, 'dist/components'));
  manifest.dependencies[packageName] = 'file:' + tarball.replaceAll('\\', '/');
  await writeFile(join(app, 'package.json'), JSON.stringify(manifest, null, 2));
  pnpm(['install', '--no-frozen-lockfile'], app);
  pnpm(['exec', 'ng', 'build', 'consumer', '--configuration', 'production'], app);
  pnpm(['exec', 'node', 'verify.mjs'], app);
  if (args.includes('--browser')) {
    const { verifyHydration } = await import('./consumer-browser.mjs');
    await verifyHydration(join(app, 'dist/consumer/browser'));
  }
} finally {
  await rm(app, { recursive: true, force: true });
}
