# ADR 0005 — Custom contracts for data-grid and calendar values

- Status: accepted
- Date: 2026-12-29

## Decision

Compose the grid from CDK Table, Bidi, and Scrolling with reusable Spartan styles and controls. Accept server state and emit typed intent. Expose date-only Gregorian ISO values and perform Jalali calendar operations behind an internal date adapter using Spartan's Brain Jalali implementation.

## Reasons

The grid needs one owner for pinning geometry and visible-row state. Controlled inputs let consumer code own remote requests and concurrency. Date-only ISO values travel consistently across forms, serialization, SSR, and calendar display modes. [Spartan data table](https://spartan.ng/components/data-table), [Spartan calendar](https://spartan.ng/components/calendar)

## Alternatives considered

The TanStack recipe can supply a richer state engine if future grid scope justifies the dependency. Public JavaScript `Date` values bring timezone semantics into date-only forms. Public third-party calendar objects would bind consumer code to the implementation.

## Consequences

Prototype logical start/end pinning with virtual rows in both directions. Document grid events, identity, and keyboard behavior. Verify localized parsing, leap years, bounds, date ranges, and cross-timezone hydration for the calendar contracts.

