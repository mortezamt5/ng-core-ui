# ADR 0004 — Signals-first, zoneless-compatible, SSR-safe state

- Status: accepted
- Date: 2026-12-29

## Decision

Use standalone components, OnPush-compatible templates, signals for local reactive state, computed values for derivation, and effects only for real side effects. Keep browser-only behavior in render-safe hooks and avoid global business state.

## Reasons

Angular 22 runs zoneless by default. Signals and explicit change notifications support OnPush and asynchronous controls. Deterministic initial state allows SSR markup to hydrate consistently. [Zoneless guide](https://angular.dev/guide/zoneless), [SSR guide](https://angular.dev/guide/ssr)

## Alternatives considered

Zone-dependent event assumptions would make integration less predictable. RxJS-heavy local state would add machinery where signal state is sufficient. A shared data store would violate the product scope.

## Consequences

Tests exercise the zoneless package, including asynchronous updates, Reactive Forms, and overlay lifecycles. SSR smoke tests verify render and hydration before browser-only work runs.

