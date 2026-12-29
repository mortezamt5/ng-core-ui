# ADR 0002 — Spartan is an internal source and foundation

- Status: accepted
- Date: 2026-12-29

## Decision

Acquire matching components with the pinned Spartan Angular CLI schematics. Keep Helm source under `projects/components/src/internal/spartan` and Brain as a regular dependency. Expose NG Core UI selectors, types, and tokens.

## Reasons

Spartan's Brain and Helm model provides accessible primitives and editable source. Its generated `Hlm*` and `Brn*` names are implementation details and would couple consumers to Spartan's release cadence.

## Alternatives considered

Reimplementing available controls would duplicate accessibility behavior. Exposing Spartan imports would make NG Core UI's public contract unstable.

## Consequences

Record the generator version, component ID, style, generated files, upstream commit, and local changes. Preserve and distribute the full Spartan MIT notice with copied source. Review Brain and CLI upgrades alongside a diff of the generated Helm source and rerun component and package checks. [Supported Angular versions](https://spartan.ng/documentation/version-support), [update guide](https://spartan.ng/documentation/update-guide), [license](https://github.com/spartan-ng/spartan/blob/bbdfe3c28a5cf187c135bd41b27354355f739848/LICENSE)

