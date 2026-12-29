# Design system

Import the compiled stylesheet once in the application's global styles.

```css
@import '@ng-core-ui/components/styles.css';
```

Register defaults through Angular application providers and import `UiScope` in the component that owns the library subtree.

```ts
import { provideUiCore } from '@ng-core-ui/components';

export const appConfig = {
  providers: [
    provideUiCore({
      theme: 'emerald',
      appearance: 'material',
      mode: 'light',
      density: 'comfortable',
      locale: 'fa-IR',
      direction: 'ltr',
      toast: { maxVisible: 3, defaultDuration: 5000 },
      translations: { 'fa-IR': { 'state.empty': 'فهرست خالی است.' } },
    }),
  ],
};
```

```html
<main uiScope #ui="uiScope">
  <p>{{ ui.translate('state.empty') }}</p>

  <section [uiScope]="{ appearance: 'raised', direction: 'rtl' }">
    <!-- Local appearance and direction override the surrounding scope. -->
  </section>
</main>
```

Inject `UiCore` to read its `settings` and `toast` signals or apply a typed runtime patch with `core.configure({ theme: 'violet', mode: 'dark' })`. Angular binds the resulting attributes and styles on each scope during render, including SSR. Put `uiScope` on the element that owns the library UI. The application owns the surrounding document's language and direction.

Defaults are blue, flat, light, comfortable, en-US, LTR, and three visible toasts at 5,000 ms. Toast settings are available for the future toast facade. `maxVisible` is a positive integer. `defaultDuration` uses nonnegative milliseconds, with zero reserved for a persistent toast.

## Independent design settings

| Setting           | Values and effect                                                                                                                                                                                                    |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color theme       | Blue, emerald, violet, orange, slate, or a typed organizational palette. Selects primary and secondary color pairs over shared semantic colors.                                                                      |
| Appearance        | Flat uses plain surfaces. Material adds soft elevation. Raised adds an offset shadow. Glass uses translucency and backdrop blur. Minimal uses square, low-emphasis surfaces. Each is demonstrated in the playground. |
| Mode              | Light and dark select different values from the same semantic palette and update CSS `color-scheme`.                                                                                                                 |
| Density           | Compact, comfortable, and spacious define control sizes, surface padding, and layout gaps.                                                                                                                           |
| Semantic color    | Primary, secondary, success, warning, danger, and neutral describe emphasis or status.                                                                                                                               |
| Component variant | A component's own rendering contract, such as solid, outline, or ghost, uses semantic tokens and can be combined with any theme or appearance.                                                                       |

A custom theme can extend a built-in palette with typed semantic properties in either mode. Supply paired foreground colors when your background differs enough to affect contrast.

```ts
import type { UiTheme } from '@ng-core-ui/components';

const brand: UiTheme = {
  base: 'slate',
  light: { '--ui-primary': '#7921ac', '--ui-primary-foreground': '#fff' },
  dark: { '--ui-primary': '#d49bfa', '--ui-primary-foreground': '#2d1039' },
};
```

Consumer CSS can override tokens on a scope or component. Apply a plain palette rule to the scope element itself when overriding its built-in theme defaults.

```css
.brand-scope {
  --ui-primary: #7921ac;
  --ui-radius-surface: 0.75rem;
}
```

## Token families

| Family                   | Representative custom properties                                                                        |
| ------------------------ | ------------------------------------------------------------------------------------------------------- |
| Semantic colors and text | `--ui-primary`, `--ui-primary-foreground`, `--ui-success`, `--ui-foreground`, `--ui-muted-foreground`   |
| Surfaces and borders     | `--ui-background`, `--ui-surface`, `--ui-surface-foreground`, `--ui-border`, `--ui-border-width`        |
| Appearance               | `--ui-radius-control`, `--ui-radius-surface`, `--ui-shadow-md`, `--ui-elevation`, `--ui-surface-tint`   |
| Typography               | `--ui-font-family`, `--ui-font-size-sm`, `--ui-font-weight-semibold`, `--ui-line-height`                |
| Spacing and sizes        | `--ui-space-4`, `--ui-density-gap`, `--ui-density-padding`, `--ui-control-size-md`                      |
| Focus and disabled       | `--ui-focus-ring`, `--ui-focus-width`, `--ui-focus-offset`, `--ui-disabled`, `--ui-disabled-foreground` |
| Stacking and motion      | `--ui-z-popover`, `--ui-z-dialog`, `--ui-z-toast`, `--ui-duration-normal`, `--ui-easing`                |

The [token stylesheet](../projects/components/src/styles/tokens.css) contains all defaults. CSS-only consumers can use `data-ui-theme="light"` or `data-ui-theme="dark"` to set the mode on a subtree.

## Localization and direction

Use `UiScope.translate(key)` from scoped content and `UiCore.translate(key, locale?)` from services. Keys cover actions, validation, loading and empty states, date and time controls, pagination, dialogs, and accessible names. Locale values use BCP 47 tags. Lookup tries the app's exact locale overrides, app language overrides, then the matching built-in locale and its overrides. Persian tags fall back to fa-IR and other tags fall back to en-US. Direction is a separate setting for both.

Use logical properties and start/end positions in components. An overlay adapter passes the origin's resolved settings to `uiScope` on the portal content and supplies its direction to the positioning primitive. For CSS overrides that should follow a detached portal, apply the rule to both scope elements or put the palette in a typed theme. The playground verifies Spartan Popover's content direction during an open overlay and its start alignment on open. The same settings contract is available for menus, directional icons, grid pinning, and calendar navigation as they ship.
