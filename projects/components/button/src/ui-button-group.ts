import { booleanAttribute, ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { HlmButtonGroup } from '../../src/internal/spartan/button-group/src';
import { GROUP_DISABLED, provideGroupDisabled } from './ui-button-group-context';
import type { UiButtonGroupOrientation } from './ui-button-types';

@Component({
  selector: 'ui-button-group',
  imports: [HlmButtonGroup],
  providers: [provideGroupDisabled(UiButtonGroup)],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      hlmButtonGroup
      [orientation]="orientation()"
      [attr.aria-label]="ariaLabel()"
      [attr.aria-labelledby]="ariaLabelledBy()"
      [attr.aria-disabled]="groupDisabled() ? 'true' : null"
    >
      <ng-content />
    </div>
  `,
})
export class UiButtonGroup {
  readonly orientation = input<UiButtonGroupOrientation>('horizontal');
  readonly disabled = input(false, { transform: booleanAttribute });
  /* eslint-disable @angular-eslint/no-input-rename -- Preserve native ARIA attribute names in templates. */
  readonly ariaLabel = input<string>(undefined, { alias: 'aria-label' });
  readonly ariaLabelledBy = input<string>(undefined, { alias: 'aria-labelledby' });
  /* eslint-enable @angular-eslint/no-input-rename */

  protected readonly groupDisabled = inject(GROUP_DISABLED);
}
