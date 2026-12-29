import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  model,
} from '@angular/core';
import type { UiSemanticColor } from '@ng-core-ui/components';
import { UiIcon } from '@ng-core-ui/components/icon';
import { HlmToggleGroupItem, TOGGLE_GROUP } from '../../src/internal/spartan/toggle-group/src';
import { GROUP_DISABLED } from './ui-button-group-context';
import type { UiButtonSize, UiButtonToggleValue, UiButtonVariant } from './ui-button-types';

@Component({
  selector: 'ui-button-toggle',
  imports: [HlmToggleGroupItem, UiIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      hlmToggleGroupItem
      [id]="buttonId()"
      [value]="value()"
      [disabled]="isDisabled()"
      [state]="pressed() ? 'on' : 'off'"
      [aria-label]="ariaLabel() ?? null"
      [attr.aria-labelledby]="ariaLabelledBy()"
      [attr.data-variant]="variant()"
      [attr.data-size]="size()"
      [attr.data-color]="semanticColor()"
      (stateChange)="pressed.set($event === 'on')"
    >
      <ng-content select="[uiButtonPrefix]" />
      @if (icon(); as name) {
        <ui-icon [name]="name" size="1em" [mirrorInRtl]="mirrorIconInRtl()" />
      }
      <ng-content />
      <ng-content select="[uiButtonSuffix]" />
    </button>
  `,
})
export class UiButtonToggle {
  readonly value = input<UiButtonToggleValue>();
  readonly pressed = model(false);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly variant = input<UiButtonVariant>('outline');
  readonly color = input<UiSemanticColor>();
  readonly size = input<UiButtonSize>('md');
  readonly icon = input<string>();
  readonly mirrorIconInRtl = input(false, { transform: booleanAttribute });
  readonly buttonId = input('');
  /* eslint-disable @angular-eslint/no-input-rename -- Preserve native ARIA attribute names in templates. */
  readonly ariaLabel = input<string>(undefined, { alias: 'aria-label' });
  readonly ariaLabelledBy = input<string>(undefined, { alias: 'aria-labelledby' });
  /* eslint-enable @angular-eslint/no-input-rename */

  private readonly groupDisabled = inject(GROUP_DISABLED, { optional: true });
  private readonly insideToggleGroup = !!inject(TOGGLE_GROUP, { optional: true });

  protected readonly isDisabled = computed(
    () =>
      this.disabled() ||
      !!this.groupDisabled?.() ||
      (this.insideToggleGroup && this.value() === undefined),
  );
  protected readonly semanticColor = computed(
    () => this.color() ?? (this.variant() === 'secondary' ? 'secondary' : 'primary'),
  );
}
