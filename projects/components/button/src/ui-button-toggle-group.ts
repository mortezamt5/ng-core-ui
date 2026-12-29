import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  Injector,
  model,
  viewChild,
} from '@angular/core';
import { BrnToggleGroup } from '@spartan-ng/brain/toggle-group';
import { HlmButtonGroup } from '../../src/internal/spartan/button-group/src';
import { HlmToggleGroup, TOGGLE_GROUP } from '../../src/internal/spartan/toggle-group/src';
import { GROUP_DISABLED, provideGroupDisabled } from './ui-button-group-context';
import type {
  UiButtonGroupOrientation,
  UiButtonToggleMode,
  UiButtonToggleSelection,
  UiButtonToggleValue,
} from './ui-button-types';

function isToggleValue(value: unknown): value is UiButtonToggleValue {
  return typeof value === 'string' || typeof value === 'number';
}

@Component({
  selector: 'ui-button-toggle-group',
  imports: [HlmButtonGroup, HlmToggleGroup],
  providers: [
    provideGroupDisabled(UiButtonToggleGroup),
    {
      provide: TOGGLE_GROUP,
      useFactory: () => {
        const injector = inject(Injector);
        return () => injector.get(UiButtonToggleGroup).primitive();
      },
    },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      hlmButtonGroup
      hlmToggleGroup
      [orientation]="orientation()"
      [type]="mode()"
      [value]="selection()"
      [nullable]="allowEmpty()"
      [disabled]="groupDisabled()"
      [attr.aria-label]="ariaLabel()"
      [attr.aria-labelledby]="ariaLabelledBy()"
      (valueChange)="updateSelection($event)"
    >
      <ng-content />
    </div>
  `,
})
export class UiButtonToggleGroup {
  readonly mode = input<UiButtonToggleMode>('single');
  readonly value = model<UiButtonToggleSelection>(null);
  readonly allowEmpty = input(true, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly orientation = input<UiButtonGroupOrientation>('horizontal');
  /* eslint-disable @angular-eslint/no-input-rename -- Preserve native ARIA attribute names in templates. */
  readonly ariaLabel = input<string>(undefined, { alias: 'aria-label' });
  readonly ariaLabelledBy = input<string>(undefined, { alias: 'aria-labelledby' });
  /* eslint-enable @angular-eslint/no-input-rename */

  private readonly primitive = viewChild<BrnToggleGroup<UiButtonToggleValue>>(BrnToggleGroup);
  protected readonly groupDisabled = inject(GROUP_DISABLED);
  protected readonly selection = computed(() => {
    const value = this.value();
    if (this.mode() === 'single') return isToggleValue(value) ? value : null;
    return value == null || isToggleValue(value) ? [] : [...new Set(value)];
  });

  protected updateSelection(value: unknown): void {
    if (this.mode() === 'multiple') {
      this.value.set(Array.isArray(value) ? value.filter(isToggleValue) : []);
    } else {
      this.value.set(isToggleValue(value) ? value : null);
    }
  }
}
