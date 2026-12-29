# Architecture overview

The repository is one Angular 22 workspace with one publishable library and a standalone playground. The library uses the Angular Package Format builder `@angular/build:library`, a small primary entry point, and secondary entry points added only when their implementation is complete. Angular, CDK, and RxJS compatibility follows [the version matrix](../version-matrix.md).

The build boundary is `projects/components`. The app in `projects/playground` is never published. Shared implementation and vendored Spartan source remain below `projects/components/src/internal`. Tailwind is compiled once into the shipped CSS asset. Consumers import the asset once and import components from explicit subpaths.

Spartan is an internal source foundation. Brain may be a regular runtime dependency when emitted code requires it. Public declarations must contain NG Core UI or standard Angular types only.

See [ADRs](decisions/) and [the audit](../architecture-audit.md) for accepted decisions and follow-up risks.
