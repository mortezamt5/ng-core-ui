---
name: testing-quality
description: Write and run targeted Angular TestBed, Vitest, and browser quality checks.
---

# Testing Quality

Assert observable behavior using public roles, harnesses and component APIs. Run focused tests before aggregate coverage and browser checks. Common mistake is snapshotting implementation or treating coverage as interaction evidence.

Read [the repository guidance](../../../docs/development/quality-gates.md) and [the relevant ADR](../../../docs/architecture/decisions/README.md) before changing contracts.

For UI Core changes, cover injector defaults, locale fallbacks, scope overrides, and runtime updates. Verify the packed consumer with SSR, hydration, and a clean-document comparison for native CSS. See the [design system](../../../docs/design-system.md).
