# Architecture overview

The repository is one Angular 22 workspace with one publishable library and a standalone playground. The library uses the Angular Package Format builder `@angular/build:library`, a small primary entry point, and secondary entry points added when their implementation is complete. Angular, CDK, and RxJS compatibility follows [the version matrix](../version-matrix.md).

The build boundary is `projects/components`. The app in `projects/playground` verifies the library outside that boundary. Shared implementation and vendored Spartan source remain below `projects/components/src/internal`. Tailwind compiles the dedicated, prefixed input into a single global stylesheet export with semantic tokens. Consumers load that asset once and import components from explicit subpaths.

The primary entry point exposes `provideUiCore`, `UiCore`, and `UiScope`. Application defaults and runtime changes live in Angular injector-owned signals. Scopes merge contextual settings and bind host attributes and custom palette values during Angular render. Locale and direction are independent. Overlay adapters apply the origin's effective settings to the portal and feed direction into positioning. [Design system](../design-system.md)

Spartan is an internal source foundation. The pinned Button and Popover generators have been verified and their Helm source is vendored with attribution. The playground uses Popover to exercise the scope contract across a real portal. Brain may be a regular runtime dependency when a public facade requires it. Public declarations contain NG Core UI and standard Angular types. [Component catalog](component-catalog.md)

See [ADRs](decisions/) and [the audit](../architecture-audit.md) for accepted decisions and follow-up risks.
