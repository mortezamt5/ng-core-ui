# ADR 0006 — Scope UI configuration through Angular DI

- Status: accepted
- Date: 2026-12-29

## Context

The public library needs request-local defaults, runtime theme and language changes, scoped component overrides, and portal behavior that works independently of the application's document root.

## Decision

Register options with `provideUiCore` and expose injector-owned reactive settings through `UiCore`. Use `UiScope` to resolve parent and local options, bind `lang`, `dir`, mode, palette, appearance and density, and look up localized messages. Local props override the nearest Angular scope. An overlay uses the origin's settings on its portal content and passes its direction to the placement primitive.

Keep appearance tokens separate from semantic palette, mode, density, and component variants. Bundle CSS through the prefixed Tailwind input and publish the Spartan MIT notice with the package.

## Alternatives considered

A document-wide theme service would simplify one global theme. Scoped bindings support nested providers, multiple applications on a page, SSR, and owned portal content through the same Angular render path. Reading language from document direction would make English RTL and Persian LTR applications unable to configure each choice independently.

## Verification consequences

Verify that SSR emits scope attributes and localized text, hydration reuses that markup, and browser updates propagate to a detached portal. Verify token overrides and bare native HTML styling in the packed consumer. Keep catalog facades in their own secondary entry points.
