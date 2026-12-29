---
name: design-system-theming
description: Change tokens, prefixed Tailwind utilities, theme scopes, or published CSS.
---

# Design System Theming

Map semantic tokens first, use explicit Tailwind sources, and keep theme and direction on overlay panes. Build CSS and verify computed styles on a packed import. Common mistake is reintroducing Preflight or generating class names from fragments.

Read [the repository guidance](../../../docs/development/quality-gates.md) and [the relevant ADR](../../../docs/architecture/decisions/README.md) before changing contracts.

Keep palette, mode, appearance, density, and component variants independent. Use semantic tokens and the nearest UiScope. Verify CSS token overrides and bare HTML styling in the packed consumer. See the [design system](../../../docs/design-system.md).
