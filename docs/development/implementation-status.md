# Implementation status

| Phase                           | Acceptance and current status                                                                                                                                                                                |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Prompt 00                       | Complete. [Audit](../architecture-audit.md), [version matrix](../version-matrix.md), and [ADRs](../architecture/decisions/).                                                                                 |
| Prompt 01                       | Foundation implemented. Strict workspace and frozen PNPM install, APF/CSS build, playground, engineering guidance, quality gates, and packed consumer verified locally.                                      |
| Shared design-system foundation | Implemented and verified. [Design system](../design-system.md), [scope ADR](../adr/0006-scoped-ui-configuration.md), and [Spartan provenance](../../projects/components/src/internal/spartan/PROVENANCE.md). |
| Public component phases         | Button facade and other entries are pending. See the [catalog](../architecture/component-catalog.md) for reuse decisions and sequencing.                                                                     |

## Phase 1 evidence

Verified with Node 26.15.1 and PNPM 12.31.0.

- `pnpm install --frozen-lockfile --offline` passed against the workspace lockfile.
- `pnpm check` passed format, lint, strict compilation, coverage, APF/CSS verification, and production playground build. Vitest reported 100% for the single playground slice.
- `pnpm test` passed the playground CDK harness interaction test.
- `pnpm test:e2e` passed keyboard, RTL and axe checks with `PLAYWRIGHT_CHANNEL=chrome`. The managed Chromium download was blocked by the CDN.
- `pnpm release:verify v0.1.0`, `pnpm package:pack`, and `pnpm package:smoke dist/release/ng-core-ui-components-0.1.0.tgz --browser` passed. The consumer resolved the public APF and CSS exports, prerendered, hydrated in Chrome, and responded to a zoneless interaction.
- Spartan init and Button generation succeeded in a scratch workspace. The generated source, local change, and MIT license are recorded in [provenance](../../projects/components/src/internal/spartan/PROVENANCE.md).
- `pnpm audit --prod` reported zero vulnerabilities, and `pnpm licenses list --prod` reported MIT, Apache-2.0, and 0BSD. `pnpm audit` reported 14 findings, including 3 high, all through development-only Spartan CLI dependencies. Review upstream fixes before changing the pinned generator.

## Shared design-system foundation evidence

Verified with Node 26.15.1 and PNPM 12.31.0. `pnpm install --frozen-lockfile` passed.

- Spartan CLI 1.11.3 ran `init --project=playground --theme=neutral`, `ui button`, and `ui popover` in a scratch Angular workspace and generated prerequisite `utils`. The checked-in Button matched fresh generation apart from its relative import. Popover reuses Brain positioning, dismissal and focus. Four Helm presentation directives use library semantic classes. The package includes the MIT license and attribution.
- All 43 planned generator IDs matched the pinned registry. Date Picker includes single and range sources. The catalog records CDK Table, Bidi, and Scrolling for Data Grid, native file selection with Spartan Attachment previews for File Upload, and selective Lucide imports for Icon.
- `pnpm check` passed formatting, lint, strict type and template compilation, five Vitest tests, APF and CSS validation, and production library and playground builds. The covered core and playground files reached 100% statements, functions and lines and 94.52% branches.
- `pnpm test:e2e` passed three tests with `PLAYWRIGHT_CHANNEL=chrome`. The tests verify each appearance, each built-in palette and the custom palette, dark mode, density, independent locale and direction, RTL and LTR start alignment on open, portal updates, keyboard dismissal, restored focus and axe.
- `pnpm release:verify v0.1.0`, `pnpm package:pack`, and `pnpm package:smoke dist/release/ng-core-ui-components-0.1.0.tgz --browser` passed. The separate Angular consumer built and prerendered, hydrated in Chrome, used a CSS palette override, preserved native HTML and form styles, and installed without Tailwind or Spartan.

## Blockers and next task

GitHub Actions execution and live Artifactory publishing remain pending repository-side configuration and a release tag. The local release gates need no credentials.

The next component phase adds `@ng-core-ui/components/button` with a native host and library-owned API, adapts the class merge and theme integration, adds component coverage, and extends the packed consumer to exercise the button entry point. The toast queue, broader catalog, and Data Grid pinning and virtualization prototype are also pending.
