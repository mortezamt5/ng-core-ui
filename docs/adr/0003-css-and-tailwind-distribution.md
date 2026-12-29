# ADR 0003 — Compile Tailwind internally and ship library CSS

- Status: accepted
- Date: 2026-12-29

## Decision

Compile Tailwind v4 in the workspace with explicit source scanning, prefixed utilities, and scoped overlay styles. Distribute `@ng-core-ui/components/styles.css` with semantic `--ui-*` custom properties. Leave Preflight out of the bundle.

## Reasons

A compiled asset isolates the app from library source scanning, and scoping protects app styling when both use Tailwind. Overlays need theme and direction where the portal renders. [Tailwind source detection](https://tailwindcss.com/docs/detecting-classes-in-source-files), [Preflight](https://tailwindcss.com/docs/preflight)

## Alternatives considered

Shipping raw utility source would make consumer content detection and class ordering part of the API. Shipping only component-local styles would make shared tokens and overlays harder to maintain.

## Consequences

Consumers import one global asset. JS can be tree-shaken by entry point, while the CSS asset covers the installed library. Brain's CSS peers resolve through internal dependencies. CI checks the packed CSS in plain Angular and Tailwind consumers, including nested themes, overlay scopes, and host styles.

