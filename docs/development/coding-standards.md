# Coding standards

## Public API

For a completed component, create `projects/components/<name>/src/public-api.ts`. Use named exports for its `Ui*` types and map `"./<name>"` to the source entry in `projects/components/package.json`. Angular rewrites that subpath to APF types and JS. Keep private helpers and vendored source out of the export map. Use `ui-*` element selectors or `uiX` attributes on semantic native hosts. Keep dependency direction acyclic and use public package subpaths for sibling contracts.

Update `projects/components/public-api.json` with the reviewed declaration text for each JS entry point and the CSS asset path. Review selector, input, event, token and value changes for semantic versioning before updating the snapshot.

## Angular

Use standalone Angular with default OnPush and zoneless change detection. Use typed `input()`, `output()`, and `model()` where their binding semantics fit, modern control flow, and `inject()` where appropriate. Use `computed()` for derivation and `effect()` for external synchronization. Use typed Reactive Forms. Bridge RxJS where streams are appropriate and clean up resources with `DestroyRef` or `takeUntilDestroyed`. Keep initial rendering deterministic and put browser-only work in render-safe hooks. Avoid `any`. Explain unavoidable exceptions adjacent to the code.

## Styling

Use semantic `--ui-*` tokens, logical CSS, and consistent `ui:` Tailwind prefixes on library utilities. List finite runtime utility values explicitly. Keep browser preflight out of the package. Verify computed styles and pass theme and direction to portal content.
