# NG Core UI

NG Core UI is an Angular component library distributed as `@ng-core-ui/components` through JFrog Artifactory.

Phase 1 includes an Angular 22 APF build, standalone playground, precompiled theme CSS, and isolated consumer tests. See [architecture](docs/architecture/overview.md), [component catalog](docs/architecture/component-catalog.md), and [implementation status](docs/development/implementation-status.md).

## Development

Use Node 26.15.1 and PNPM 12.31.0. Run commands from the workspace root.

```text
pnpm install --frozen-lockfile
pnpm check
pnpm start
```

For browser verification, run `pnpm exec playwright install chromium`, then `pnpm test:e2e` and `pnpm package:smoke --browser`. To use an installed Chrome, set `PLAYWRIGHT_CHANNEL=chrome` in your shell.

## Consumer stylesheet

Import `@ng-core-ui/components/styles.css` once in global styles. The package README documents light and dark theme scopes. Button and Icon are available from their secondary entry points.
