---
name: accessibility-rtl
description: Review keyboard, semantics, focus, axe results, and RTL behavior.
---

# Accessibility Rtl

Start with native semantics, document focus order and restoration, and use logical CSS. Verify actual portal direction in both layout modes. Run keyboard tests and axe in the browser. Common mistake is fixing document direction while leaving portal content in LTR.

Read [the repository guidance](../../../docs/development/testing-strategy.md) and [the relevant ADR](../../../docs/architecture/decisions/README.md) before changing contracts.

Resolve direction independently of locale. Forward the origin scope settings to detached content and pass its direction to the positioning primitive. Verify RTL start alignment, open portal content, Escape, and restored focus. See the [design system](../../../docs/design-system.md).
