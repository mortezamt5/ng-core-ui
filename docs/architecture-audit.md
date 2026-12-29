# NG Core UI repository audit and architecture decisions

## Audit result

At the start of the audit the checkout contained only `.git`. The current branch was an unborn `main`, with no tracked files and no staged or unstaged work. `origin` points to `https://github.com/mortezamt5/ng-core-ui.git` and advertised no branch heads. The working tree and its parent directories supplied no `AGENTS.md`. There were no package manifests, lockfiles, Angular configuration, source files, CI definitions, or project conventions to preserve. Only documentation was added in this phase.

The project identity is fixed as follows.

- Package name `@ng-core-ui/components`
- Public selectors use the `ui-` prefix
- Consumer imports use secondary entry points such as `@ng-core-ui/components/button`
- Consumers own API calls and server state
- The library contains reusable UI behavior, typed inputs and outputs, templates, form adapters, and accessibility behavior
- Spartan is an internal source and foundation, never a public API dependency

## Selected architecture

Use one Angular workspace with one publishable library project and many secondary entry points. Keep the workspace root small enough for a single release train and avoid micro-packages that duplicate peer dependency and CSS policy.

```text
ng-core-ui/
├── .github/workflows/                 # CI and protected release
├── docs/                              # audit, ADRs, component and release docs
├── projects/components/
│   ├── src/public-api.ts              # shared public types and providers as needed
│   ├── src/internal/                  # shared core and generated Spartan source
│   ├── src/styles/                    # token definitions and Tailwind input
│   ├── button/src/                    # button implementation, public-api.ts, unit tests
│   ├── data-grid/src/                 # grid implementation, public-api.ts, unit tests
│   └── package.json                   # source exports and dependency contracts
├── projects/playground/               # standalone examples and browser test routes
├── tests/                             # Playwright and packed-consumer smoke fixtures
├── tools/                             # CSS build, package validation, release
├── components.json                    # Spartan Angular CLI generator config
├── angular.json
├── package.json
├── pnpm-workspace.yaml
└── tsconfig*.json
```

Each secondary entry point owns its implementation and curated public exports. Common helpers and copied Helm source live under `src/internal`. Keep the dependency graph acyclic. Use relative imports for private implementation shared across entry points and use public package subpaths when depending on a sibling's public API. Keep the primary entry point small and add shared public symbols only when a consumer needs them.

The source `package.json` maps each JS subpath to its `public-api.ts`, for example `"./button": "./button/src/public-api.ts"`. The Angular 22 builder emits the `types` and `default` conditions for the APF output. Preserve a documented CSS asset export at `./styles.css` and copy the compiled file via builder assets. The builder externalizes bare specifiers. Normalize generated Helm cross-imports to relative paths during integration and check emitted JS and declarations for unresolved aliases. Use partial Angular compilation for publication and consume the built package in the playground. [Angular library guide](https://angular.dev/tools/libraries/creating-libraries#entry-points), [Angular Package Format](https://angular.dev/tools/libraries/angular-package-format)

## Dependency and CSS policy

- Keep shared Angular packages and CDK as peers, with Angular `>=22.3.4 <23`, CDK `>=22.3.5 <23`, and RxJS `^7.8.2` as the initial tested policy. Declare the framework packages the packed library uses and verify their transitive peer closure. Align framework patches in the consumer fixture. Add Router only if a published component requires it. Keep compiler, SSR builder, CLI, and test tools in workspace development dependencies. Angular and CDK patches remain independently versioned.
- Declare Brain and other imports emitted by the library as regular dependencies and explicitly allowlist them in the builder's `allowedNonPeerDependencies`. Brain's mandatory Tailwind and `tw-animate-css` peers need providers in the package dependency graph. Provide their compatible versions as approved regular dependencies so an application can install only NG Core UI and its Angular peers even with automatic peer installation turned off. Tailwind CLI and all CSS compilation stay in the workspace. Gate the actual peer graph on a strict packed install. [Brain metadata](https://registry.npmjs.org/@spartan-ng%2Fbrain/1.11.3), [pnpm settings](https://pnpm.io/settings)
- Compile a dedicated Tailwind input using explicit `@source` paths and a finite list for classes assembled at runtime. Use a distinct utility prefix for NG Core UI and adapt copied class values and their merge helper together. Audit classes supplied by Brain at runtime and scope any compatibility selectors to library markup or owned overlay panes. Emit semantic `--ui-*` tokens and library styles as precompiled CSS. Omit Preflight. Scope overlay preset overrides to NG Core UI panes and propagate theme and direction to portal content. [Tailwind source detection](https://tailwindcss.com/docs/detecting-classes-in-source-files), [Preflight](https://tailwindcss.com/docs/preflight)
- Import `@ng-core-ui/components/styles.css` once from global app styles. CSS is independently loaded and covers the installed library, while JS tree-shaking follows secondary entries. Keep component registration and icon imports local. Mark JS side-effect-free only after checking it and preserve the CSS asset in the package's `sideEffects` metadata. Gate a button-only production build on exclusion of grid, date, and full-icon-catalog code.
- Use standalone components, strict templates, OnPush, signals for local state, `computed` for derivation, and `effect` for genuine side effects. Angular 22 uses zoneless change detection by default. Keep initial renders deterministic across SSR and hydration, and use `afterNextRender` or an injected platform check for layout, timers, observers, and browser globals. Ensure RxJS and CVA callbacks update signals or notify Angular explicitly where needed. [Zoneless guide](https://angular.dev/guide/zoneless), [SSR guide](https://angular.dev/guide/ssr)

## Spartan capability matrix

The prompt specifies a few components and risk areas. The table covers the proposed initial inventory, including components inferred from the required forms, overlays, server-driven data, and date behavior.

Brain is the maintained, headless Angular npm dependency. Helm is the styled source copied into the workspace. Use the official Angular CLI workflow in Prompt 01. [Installation](https://spartan.ng/documentation/installation), [CLI](https://spartan.ng/documentation/cli), [configuration](https://spartan.ng/documentation/components-json)

1. Install the pinned development CLI with `pnpm add -Dw -E @spartan-ng/cli@1.11.3`. Install the selected Angular/CDK and Brain versions before generation so the schematic detects the intended dependency line.
2. Set workspace-root `components.json` to `{"componentsPath":"projects/components/src/internal/spartan","importAlias":"@ng-core-ui-internal/helm","style":"vega"}`. Use a neutral starting theme.
3. Run `pnpm exec ng g @spartan-ng/cli:init --project=playground --theme=neutral`. Review theme and dependency edits and integrate the relevant styles into the library CSS input. The table shows the positional ID for each `pnpm exec ng g @spartan-ng/cli:ui <id>` command. The generator also acquires support files, such as `utils` for `button` and `calendar`, `popover`, and `input-group` for `date-picker`.
4. Record the generated paths, command, style, Brain/CLI version, upstream commit, and local patches. Pin the source to Spartan CLI 1.11.3, which reports commit `bbdfe3c28a5cf187c135bd41b27354355f739848`. Preserve the full Spartan MIT notice with copied code and ship it with the package. Update Brain and CLI together, then review and diff regenerated Helm source in a scratch copy. [Generator IDs](https://github.com/spartan-ng/spartan/blob/bbdfe3c28a5cf187c135bd41b27354355f739848/libs/cli/src/generators/ui/supported-ui-libraries.json), [generator dependency graph](https://github.com/spartan-ng/spartan/blob/bbdfe3c28a5cf187c135bd41b27354355f739848/libs/cli/src/generators/ui/primitive-deps.ts), [MIT license](https://github.com/spartan-ng/spartan/blob/bbdfe3c28a5cf187c135bd41b27354355f739848/LICENSE), [update guide](https://spartan.ng/documentation/update-guide)

| Planned NG Core UI component | Spartan capability | Decision | Acquisition or foundation |
| --- | --- | --- | --- |
| Button | Helm and Brain native button behavior | Extend | `button`. Compose on the native host and expose a library-owned variant and accessibility contract. |
| Badge, card, alert, separator, skeleton, empty, avatar | Generated presentation primitives | Direct reuse | `badge`, `card`, `alert`, `separator`, `skeleton`, `empty`, `avatar`. Keep behavior and add public facades. |
| Accordion, tabs | Generated keyboard and selection primitives | Extend | `accordion`, `tabs`. Define library-owned controlled-state contracts. |
| Input, textarea, checkbox, radio group, switch, slider, native select | Generated controls | Extend | `input`, `textarea`, `checkbox`, `radio-group`, `switch`, `slider`, `native-select`. Expose Reactive Forms integration. |
| Select, combobox, autocomplete | Generated controls | Extend | `select`, `combobox`, `autocomplete`. Pass consumer options through typed identities and templates. |
| Field, label, input group | Generated field composition | Direct reuse | `field`, `label`, `input-group`. Keep label, description, and error wiring. |
| Input OTP | Generated form primitive | Extend | `input-otp`. Apply shared Reactive Forms and value rules. |
| Dialog, alert dialog, popover, tooltip, dropdown menu, sheet, drawer | Generated overlays | Extend | `dialog`, `alert-dialog`, `popover`, `tooltip`, `dropdown-menu`, `sheet`, `drawer`. Apply owned configuration, themed portals, and focus contracts. |
| Toast | Sonner Brain and Helm source | Extend | `sonner`. Expose a library-owned notification API. |
| Spinner, progress, attachment | Generated presentation primitives | Direct reuse | `spinner`, `progress`, `attachment`. Adapt icon binding where needed. |
| Breadcrumb, toggle, toggle group | Generated navigation and selection primitives | Extend | `breadcrumb`, `toggle`, `toggle-group`. Own navigation and state contracts. |
| Calendar, date picker, date range picker | Generated calendar and single/range picker source with a Brain Jalali adapter | Extend | `calendar`, `date-picker`. Range ships in the same generator. Use `BrnJalaliDateAdapter` from the official Brain date-time export behind a typed library adapter. |
| Pagination | Generated controls | Extend | `pagination`. Adapt to consumer-owned paging and a defined page index. |
| Table | Generated native table styling directives | Direct reuse | `table`. Expose semantic table parts. |
| Data grid including virtual rows | Spartan data-table is a recipe using Helm table directives and TanStack | NG Core UI implementation | Acquire `table`, `pagination`, and matching controls. Use CDK Table, Bidi, and Scrolling for enterprise behavior. [Spartan recipe](https://spartan.ng/components/data-table), [CDK Table](https://material.angular.dev/cdk/table/overview), [CDK Scrolling](https://material.angular.dev/cdk/scrolling/overview) |
| File upload control | Generated attachment presentation | NG Core UI implementation | Acquire `attachment` for previews. Use a native file input and drag/drop for file selection. The app supplies upload progress and handles cancellation intent. |
| Icon | Generated Helm templates use Lucide glyphs through Ng Icons | NG Core UI implementation | Use the official `@lucide/angular` integration for the public renderer and adapt internal Helm icon bindings. [Lucide Angular](https://lucide.dev/guide/packages/lucide-angular) |

Direct reuse keeps the generated behavior behind the NG Core UI facade, allowing styling and icon integration edits. Extension adds NG Core UI behavior, lifecycle, or state contracts. The NG Core UI implementation category covers missing product behavior and still reuses matching Spartan parts where available.

## Public API boundary

- Expose library-owned `Ui*` components, directives, tokens, event types, and template contexts through explicit entry points. Use `ui-*` on element selectors or on native hosts where their semantics matter, such as a button. Use Angular types where the contract calls for an Angular primitive such as `TemplateRef` or Reactive Forms. Keep interfaces for optional integrations under library ownership.
- Keep Spartan, Lucide, and any grid engine imports inside implementation files. Check public declaration signatures, inherited types, host directive metadata that reaches public declarations, emitted module imports, and the package's complete export list. Capture an API snapshot and require a semver review for changes to selectors, inputs, outputs, value types, or documented tokens.
- Use typed inputs for values and configuration and typed outputs for user intent. A standard Reactive Forms adapter owns disabled, touched, and value propagation for custom controls. Consumers own data fetches, policy validation, application routing, and business and server state. Keep shared public providers in the root entry point as concrete use cases arise.

## Testing, documentation, release, and CI

Use Vitest and Angular TestBed with jsdom for behavior and forms. Use Playwright and axe-core for real layout, overlays, focus, keyboard navigation, accessibility, RTL, and visual checks. Use the playground for documentation examples and browser test routes. Build an isolated app against the packed tarball for release checks. Keep its imports on public subpaths and render and hydrate it in a zoneless setup. Cover Chrome, Firefox, and WebKit for layout-sensitive behavior.

Recommend GitHub Actions because `origin` is on GitHub and the checkout has no CI configuration. On pull requests run a frozen install with pinned Node and PNPM, lint and strict compilation, tests, production CSS and APF builds, export and declaration validation, Playwright, and a packed-consumer smoke test. Use a protected release job to publish the same tested tarball for a version tag to the configured JFrog npm repository. Configure the registry URL through release settings and scope npm credentials to that host and path. Keep registry credentials in the protected job. Put `private: true` on the workspace root and keep the built library publishable. [GitHub Actions](https://docs.github.com/en/actions), [JFrog npm repositories](https://docs.jfrog.com/artifactory/docs/npm-repositories)

## Risks and required later decisions

- **Tailwind in consuming apps.** Test token overrides, style order, runtime classes, overlay animation, and host styles in both a plain Angular fixture and an app with its own Tailwind configuration. Confirm the supported browser set against Tailwind 4's CSS baseline. [Tailwind compatibility](https://tailwindcss.com/docs/compatibility)
- **Spartan source ownership.** Record local maintenance and source attribution alongside the vendored code. Upstream package updates and Helm source changes are separate reviews. Preserve the MIT notice and verify Lucide's ISC and inherited Feather MIT notices for distributed icon code. [Spartan update guide](https://spartan.ng/documentation/update-guide), [Lucide license](https://lucide.dev/license)
- **Package exports and peer drift.** Test the published Angular peer floor and the latest supported Angular 22 tooling with strict peer resolution on a packed install. Verify every exported file, the CSS subpath and assets, and the absence of implementation subpaths. Version-check Angular, CDK, Spartan, TypeScript, and the builder before installation or upgrades.
- **Server-driven grid.** Accept typed rows, stable row keys, column definitions, request state, total count, loading and error state. Emit page, sort, filter, and selection intent. The consumer reconciles concurrent requests and supplies rows. Keep selection stable by row key across pages. Use native table semantics for tabular data and define keyboard focus behavior before enabling an interactive ARIA grid.
- **RTL and frozen columns.** Model pinning as logical `start` and `end`. Derive sticky offsets from rendered column widths in each pinned group, refresh on resize, visibility and direction changes, and use CDK Bidi and normalized scrolling. Test horizontal scrolling, both pinned edges, sticky header intersections, resized columns and focus order in both directions. Prove the fixed-row virtualization and sticky-layout combination before promising it, and keep the non-virtual CDK table path available.
- **Jalali dates.** Round-trip date-only Gregorian ISO values at the public boundary and parse, render, and navigate Gregorian or Jalali civil dates within the adapter. Define bounds as inclusive civil dates, specify range ordering and empty value semantics, and use separate locale, calendar system, and direction settings. Validate Persian digit parsing, leap Esfand, Nowruz, keyboard navigation, cross-calendar limits, SSR timezone and a deterministic reference date. Spartan's sample wires locale text and the adapter for a calendar. Verify typed picker input and ranges separately. [Calendar](https://spartan.ng/components/calendar), [Jalali example source](https://github.com/spartan-ng/spartan/blob/bbdfe3c28a5cf187c135bd41b27354355f739848/apps/app/src/app/pages/%28blocks%29/blocks/calendar/calendar-jalali/calendar-jalali.component.ts), [adapter source](https://github.com/spartan-ng/spartan/blob/bbdfe3c28a5cf187c135bd41b27354355f739848/libs/brain/date-time/src/lib/jalali-date-adapter.ts)
- **Dynamic Lucide names.** Each feature imports its own glyphs. Expose a finite typed icon registry with opt-in consumer registration and a consistent missing-name fallback. Use literal import targets for any asynchronous loading. Check decorative and labelled icons, unknown names, SSR rendering, and bundle size. [Lucide Angular](https://lucide.dev/guide/packages/lucide-angular)

## Ordered implementation plan

1. **Prompt 01.** Recheck the stable versions and bootstrap a strict Angular CLI workspace with PNPM 12, Node 26 LTS, the `projects/components` library, and the standalone playground. Use the Angular 22 builder and preserve the audit and ADRs when applying scaffolded files. Configure the library CSS build, pack checks, and minimal CI validation.
2. **Prompt 01 acceptance slice.** Initialize Spartan and generate only `button` and its prerequisite helpers using the command in the matrix. Record provenance. Implement `UiButton` on a native button and export it from `@ng-core-ui/components/button`. Pack the APF output and install the tarball in a fresh zoneless Angular consumer with strict peer resolution and automatic peer installation disabled. Verify the public import, compiled CSS, disabled and keyboard behavior, and SSR/hydration. Check the declarations and bundle graph for internal alias leaks and unrelated component payload.
3. Add foundational visual primitives, icon handling, and Reactive Forms controls in dependency order. Document each public contract and exercise it in the playground.
4. Add overlays and feedback. Establish focus, overlay styling and RTL checks before adding portal-based calendar and date input. Validate the Jalali and range contracts with localized tests.
5. Add table and pagination. Prototype pinning, direction changes and fixed-row virtualization in one grid fixture, then implement the typed server-driven grid. Add file selection and attachment composition with consumer-supplied upload state.
6. Expand the cross-browser, accessibility, and packed-consumer release gates. Configure the protected publish job with the organization's JFrog repository settings.

