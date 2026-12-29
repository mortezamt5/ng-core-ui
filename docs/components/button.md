# Button and button groups

Import `UiButton`, `UiButtonGroup`, `UiButtonToggle`, and `UiButtonToggleGroup` from `@ng-core-ui/components/button`. Add the standalone components you use to your Angular imports and load `@ng-core-ui/components/styles.css` in global styles. Place them within the relevant `uiScope` to apply app or subtree settings.

## Button

`<ui-button>` renders a native button. The default `type` is `button`. Use `submit` and `reset` for their native form actions. The optional `name`, `value`, and `form` inputs are passed to the native button. Listen for its bubbling `(click)` or handle form submission at the form.

| Input                     | Values and defaults                                                                                                                                        |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `variant`                 | `solid` (default), `outline`, `ghost`, `secondary`, `flat`, `raised`, `icon-only`                                                                          |
| `color`                   | `primary`, `secondary`, `success`, `warning`, `danger`, `neutral`. Defaults to `secondary` for that variant and `primary` elsewhere.                       |
| `size`                    | `sm`, `md` (default), `lg`. Each uses the active density's control dimensions.                                                                             |
| `disabled`                | Native disabled state.                                                                                                                                     |
| `loading`                 | Shows a spinner and announces `state.loading` in the effective UI locale. Keeps the control focused and cancels activation and form submission while busy. |
| `fullWidth`               | Fills available inline space.                                                                                                                              |
| `icon`, `mirrorIconInRtl` | A decorative Lucide name and optional mirroring for supported horizontal navigation glyphs.                                                                |

Use projected text as the accessible name. For icon-only buttons supply `aria-label` or `aria-labelledby` with a literal value or an Angular input binding such as `[aria-label]`. The component also forwards `aria-describedby`, `aria-controls`, `aria-expanded`, and `aria-haspopup` as inputs. Put supporting content on the leading or trailing side with `uiButtonPrefix` and `uiButtonSuffix`. Use noninteractive content inside the button.

```html
<ui-button type="submit" icon="circle-check" [loading]="saving()">Save</ui-button>
<ui-button variant="outline" type="reset">Reset</ui-button>
<ui-button variant="ghost" color="danger">Remove</ui-button>
<ui-button variant="secondary">Cancel</ui-button>
<ui-button variant="flat" color="warning">Review</ui-button>
<ui-button variant="raised" size="lg">Continue</ui-button>
<ui-button variant="icon-only" aria-label="Settings" icon="settings" />

<ui-button fullWidth variant="outline">
  <ui-icon uiButtonPrefix name="user-round" />
  Profile
  <ui-icon uiButtonSuffix name="chevron-right" mirrorInRtl />
</ui-button>
```

## Groups and toggles

`<ui-button-group>` joins direct child buttons. `<ui-button-toggle-group>` adds selection for direct child `<ui-button-toggle>` components. Both expose `orientation="horizontal"` (default) or `"vertical"`, `disabled`, `aria-label`, and `aria-labelledby`. Supply a group name when the grouping provides context for the buttons. The group forwards disabled state to its members.

Each toggle group item takes a unique `string | number` value. `mode="single"` emits a scalar or `null`. `mode="multiple"` emits an array in selection order. Bind `[value]` and `(valueChange)` or use `[(value)]` with `UiButtonToggleSelection`. A value shape outside the active mode renders an empty selection. Use `[allowEmpty]="false"` to keep the last selected item pressed. Set the initial value explicitly when a selection is required from the start. Give a standalone toggle `[(pressed)]` for boolean state and keep its accessible name stable as the state changes. Use `[(value)]` and `(valueChange)` for the whole group.

```html
<ui-button-group aria-label="Navigation">
  <ui-button variant="outline" icon="arrow-left" mirrorIconInRtl>Previous</ui-button>
  <ui-button variant="outline" icon="arrow-right" mirrorIconInRtl>Next</ui-button>
</ui-button-group>

<ui-button-toggle-group aria-label="View" [(value)]="view" [allowEmpty]="false">
  <ui-button-toggle value="list">List</ui-button-toggle>
  <ui-button-toggle value="grid">Grid</ui-button-toggle>
</ui-button-toggle-group>

<ui-button-toggle-group aria-label="Filters" mode="multiple" [(value)]="filters">
  <ui-button-toggle value="active">Active</ui-button-toggle>
  <ui-button-toggle value="paused" disabled>Paused</ui-button-toggle>
</ui-button-toggle-group>

<ui-button-toggle [(pressed)]="pinned">Pin</ui-button-toggle>
```

Groups use `role="group"` and toggle buttons use `aria-pressed` in both modes. Tab visits enabled controls. Space and Enter activate the focused button. Inside a group, Left and Right follow the horizontal visual order in LTR and RTL, and Up and Down move through a vertical group. Arrow keys wrap and skip unavailable items. Home and End focus the first and last available member. Focus movement keeps the current selection.

The styles use semantic colors, logical borders, appearance and density tokens, and a focus-visible outline. The playground demonstrates all button variants and shares its theme, appearance, direction, density, mode, and locale controls with the examples. Toggle selection is a typed Angular model. Use Angular template bindings to connect it to application state.
