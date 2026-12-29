# NG Core UI

## Identity

NG Core UI is a publishable Angular component library distributed as `@ng-core-ui/components` through JFrog Artifactory. Phase 1 establishes the workspace and quality gates. Components are added only with complete public contracts.

## Boundaries

- `projects/components` is the publishable library. `projects/playground` is verification and documentation only.
- Public APIs are explicit from `src/public-api.ts` or a secondary entry point. Public element selectors use `ui-`.
- Spartan Brain and vendored Helm source are internal implementation details. Never expose `Brn*`, `Hlm*`, Spartan types, or internal aliases.
- Consumers own fetching, server state, routing, and business validation. The library owns rendering, typed interaction, form adapters, and accessibility behavior.

## Structure

Use `projects/components/src/internal` for shared implementation and copied Spartan source, `projects/components/src/styles` for tokens and library CSS, `projects/playground` for examples, `tests` for browser and consumer fixtures, and `tools` for deterministic checks.

## Angular and TypeScript

Use standalone components, strict templates, signals for local state, `computed` for derivation, `effect` only for side effects, typed Reactive Forms, OnPush-compatible templates, and zoneless-safe lifecycle code. Avoid `any`. Browser globals and observers require SSR-safe guards and cleanup.

## Styling, themes, and localization

Compile the dedicated Tailwind input with the UI prefix and explicit sources. Ship `@ng-core-ui/components/styles.css` with semantic `--ui-*` tokens and no Preflight. Preserve theme and direction on overlay content. Model RTL with logical properties. Public date contracts use date-only Gregorian ISO values and internal adapters may render Jalali.

## Quality and release

Use `pnpm install --frozen-lockfile`, `pnpm build:production`, then `pnpm start` for playground work. Use Conventional Commits. CI is authoritative. For release steps, see [quality gates](docs/development/quality-gates.md).

## Definition of Done

Run `pnpm check` and the relevant browser and packed-consumer tests. Verify public exports and compatibility, document behavior and regressions, and record command results and blockers in [implementation status](docs/development/implementation-status.md).

## Workflow

Read the relevant [architecture docs](docs/architecture/overview.md) and load only applicable skills. Inspect the targeted implementation and public API. Define compatibility impact, implement the smallest complete change, add tests, run focused checks, build, review accessibility, performance and architecture regressions, and update docs. See [feature workflow](docs/development/feature-workflow.md).

## Skills

Discover guidance under `.agents/skills/<name>/SKILL.md`. Read the metadata to select the relevant skill, then follow its links for details. Keep skill names aligned with their directories.
