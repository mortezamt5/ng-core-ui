# ADR 0001 — One publishable library with secondary entry points

- Status: accepted
- Date: 2026-12-29

## Decision

Publish one package named `@ng-core-ui/components` with a small root entry point and secondary entry points such as `button` and `data-grid`. Build partial-compiled APF with Angular CLI's `@angular/build:library` builder.

## Reasons

A single release train keeps Angular, CDK, Spartan, CSS, and peer dependency compatibility coordinated. APF entry points give consumers explicit import paths and give bundlers entry-level code splitting. Angular 22's builder generates the APF export paths from the source export map. [Angular Package Format](https://angular.dev/tools/libraries/angular-package-format)

## Alternatives considered

Separate npm packages would multiply release and peer dependency work. A flat entry point would concentrate public symbols in a single import path. The stable `ng-packagr` release remains compatible with Angular 22, but the publisher deprecated it in favor of the CLI builder. [ng-packagr metadata](https://registry.npmjs.org/ng-packagr/22.3.0)

## Consequences

CI validates each output export and installs the tarball in a fresh consumer. Public declaration signatures must use NG Core UI or standard Angular types. Private linker metadata and implementation imports must resolve within the tarball or through declared dependencies.

