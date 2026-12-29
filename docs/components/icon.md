# Icon

Import `UiIcon` from `@ng-core-ui/components/icon` and add it to your standalone imports. Load `@ng-core-ui/components/styles.css` from global styles. Copy the kebab-case name from the [Lucide catalog](https://lucide.dev/icons/) into `name` or bind a runtime string.

```html
<ui-icon name="circle-check" label="Verified" />
<ui-icon name="user-round" [size]="32" [strokeWidth]="1.5" color="var(--ui-primary)" />
<ui-icon name="arrow-left" label="Back" mirrorInRtl />
<ui-icon [name]="statusIcon()" />
```

The default size is 24 and stroke width is 2. `size` accepts a number or a CSS length such as `1em`. The stroke uses `currentColor` unless `color` overrides it. The icon is decorative when `label` is omitted or `decorative` is true. A labelled icon exposes a single image role and accessible name. `mirrorInRtl` flips `arrow-left`, `arrow-right`, `chevron-left`, and `chevron-right` in an RTL subtree. Opt in for logical navigation such as Back or Next and leave it off for physical directions.

## Name resolution and bundle size

The default entry point uses named imports from `@lucide/angular@1.96.0` and supports the following built-in Lucide names without app configuration.

`arrow-down`, `arrow-left`, `arrow-right`, `arrow-up`, `check`, `chevron-down`, `chevron-left`, `chevron-right`, `chevron-up`, `circle-check`, `circle-question-mark`, `download`, `ellipsis`, `loader-circle`, `minus`, `plus`, `search`, `settings`, `trash-2`, `user-round`, `x`.

For arbitrary names from the pinned catalog, add a single provider at the application or feature route that needs it.

```ts
import { provideUiIconCatalog } from '@ng-core-ui/components/icon/catalog';

export const appConfig = { providers: [provideUiIconCatalog()] };
```

The catalog provider includes all glyphs in the importing bundle. Put its import in a lazily loaded route configuration if only that feature needs the full catalog. For a finite additional set, install `@lucide/angular` in the consumer and use named imports with `provideUiIcons`.

```ts
import { LucideShieldCheck, LucideWrench } from '@lucide/angular';
import { provideUiIcons } from '@ng-core-ui/components/icon';

export const featureProviders = [provideUiIcons(LucideShieldCheck.icon, LucideWrench.icon)];
```

Feature registries inherit parent registrations. Local definitions take precedence. Both options resolve synchronously on the server and in the browser. The production smoke test checks that ordinary button and icon imports omit a catalog-only glyph. When a name is unavailable, the component renders `circle-question-mark` and sets `data-ui-missing-icon` to the requested value. The renderer uses Angular SVG template bindings.
