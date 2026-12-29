import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';

export function pnpm(args, cwd = process.cwd()) {
  const launcher = process.env.npm_execpath;
  assert(launcher, 'Run this script with its pnpm package command');
  const nativeLauncher = launcher.endsWith('.exe');
  const { status, error } = spawnSync(
    nativeLauncher ? launcher : process.execPath,
    nativeLauncher ? args : [launcher, ...args],
    { cwd, stdio: 'inherit' },
  );
  if (error) throw error;
  assert.equal(status, 0, 'pnpm command failed: ' + args.join(' '));
}
