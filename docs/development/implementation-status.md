# Implementation status

| Phase                  | Acceptance and current status                                                                                                                                           |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Prompt 00              | Complete. [Audit](../architecture-audit.md), [version matrix](../version-matrix.md), and [ADRs](../architecture/decisions/).                                            |
| Prompt 01              | Foundation implemented. Strict workspace and frozen PNPM install, APF/CSS build, playground, engineering guidance, quality gates, and packed consumer verified locally. |
| Prompt 02              | Pending. Add the Button facade and publishable secondary entry point with keyboard, disabled, accessibility, RTL, and packed-consumer checks.                           |
| Later component phases | Pending. See the [catalog](../architecture/component-catalog.md) for dependencies and sequencing.                                                                       |

## Phase 1 evidence

Verified with Node 26.15.1 and PNPM 12.31.0.

- `pnpm install --frozen-lockfile --offline` passed against the workspace lockfile.
- `pnpm check` passed format, lint, strict compilation, coverage, APF/CSS verification, and production playground build. Vitest reported 100% for the single playground slice.
- `pnpm test` passed the playground CDK harness interaction test.
- `pnpm test:e2e` passed keyboard, RTL and axe checks with `PLAYWRIGHT_CHANNEL=chrome`. The managed Chromium download was blocked by the CDN.
- `pnpm release:verify v0.1.0`, `pnpm package:pack`, and `pnpm package:smoke dist/release/ng-core-ui-components-0.1.0.tgz --browser` passed. The consumer resolved the public APF and CSS exports, prerendered, hydrated in Chrome, and responded to a zoneless interaction.
- Spartan init and Button generation succeeded in a scratch workspace. The generated source, local change, and MIT license are recorded in [provenance](../../projects/components/src/internal/spartan/PROVENANCE.md). Public component exports begin in Prompt 02.
- `pnpm audit --prod` reported zero vulnerabilities, and `pnpm licenses list --prod` reported MIT, Apache-2.0, and 0BSD. `pnpm audit` reported 14 findings, including 3 high, all through development-only Spartan CLI dependencies. Review upstream fixes before changing the pinned generator.

## Blockers and next task

GitHub Actions execution and live Artifactory publishing remain pending repository-side configuration and a release tag. The local release gates need no credentials.

Prompt 02 adds `@ng-core-ui/components/button` behind a native host and library-owned API, adapts the class merge and theme integration, adds component coverage, and extends the packed consumer to exercise the button entry point. Data Grid follows the ADR 0005 prototype and contract work.
