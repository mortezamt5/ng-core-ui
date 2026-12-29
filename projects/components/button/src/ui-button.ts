import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
} from '@angular/core';
import { UiCore, UiScope, type UiSemanticColor } from '@ng-core-ui/components';
import { UiIcon } from '@ng-core-ui/components/icon';
import { HlmButton } from '../../src/internal/spartan/button/src';
import { GROUP_DISABLED } from './ui-button-group-context';
import type { UiButtonSize, UiButtonType, UiButtonVariant } from './ui-button-types';

@Component({
  selector: 'ui-button',
  imports: [HlmButton, UiIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.ui-button-full-width]': 'fullWidth()' },
  template: `
    <button
      hlmBtn
      [type]="type()"
      [disabled]="isDisabled()"
      [attr.name]="name()"
      [attr.value]="value()"
      [attr.form]="form()"
      [attr.aria-label]="ariaLabel()"
      [attr.aria-labelledby]="ariaLabelledBy()"
      [attr.aria-describedby]="ariaDescribedBy()"
      [attr.aria-controls]="ariaControls()"
      [attr.aria-expanded]="ariaExpanded()"
      [attr.aria-haspopup]="ariaHasPopup()"
      [attr.aria-disabled]="loading() && !isDisabled() ? 'true' : null"
      [attr.aria-busy]="loading() ? 'true' : null"
      [attr.data-variant]="variant()"
      [attr.data-size]="size()"
      [attr.data-color]="semanticColor()"
      (click)="guardActivation($event)"
    >
      <ng-content select="[uiButtonPrefix]" />
      @if (loading()) {
        <ui-icon class="ui-button-spinner" name="loader-circle" size="1em" />
      } @else if (icon(); as name) {
        <ui-icon [name]="name" size="1em" [mirrorInRtl]="mirrorIconInRtl()" />
      }
      <ng-content />
      <ng-content select="[uiButtonSuffix]" />
    </button>
    <span class="ui-button-status" role="status" [attr.lang]="locale()">{{
      loading() ? loadingMessage() : ''
    }}</span>
  `,
})
export class UiButton {
  readonly type = input<UiButtonType>('button');
  readonly variant = input<UiButtonVariant>('solid');
  readonly color = input<UiSemanticColor>();
  readonly size = input<UiButtonSize>('md');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly loading = input(false, { transform: booleanAttribute });
  readonly fullWidth = input(false, { transform: booleanAttribute });
  readonly icon = input<string>();
  readonly mirrorIconInRtl = input(false, { transform: booleanAttribute });
  readonly name = input<string>();
  readonly value = input<string>();
  readonly form = input<string>();
  /* eslint-disable @angular-eslint/no-input-rename -- Preserve native ARIA attribute names in templates. */
  readonly ariaLabel = input<string>(undefined, { alias: 'aria-label' });
  readonly ariaLabelledBy = input<string>(undefined, { alias: 'aria-labelledby' });
  readonly ariaDescribedBy = input<string>(undefined, { alias: 'aria-describedby' });
  readonly ariaControls = input<string>(undefined, { alias: 'aria-controls' });
  readonly ariaExpanded = input<boolean | 'true' | 'false'>(undefined, { alias: 'aria-expanded' });
  readonly ariaHasPopup = input<'true' | 'false' | 'menu' | 'listbox' | 'tree' | 'grid' | 'dialog'>(
    undefined,
    { alias: 'aria-haspopup' },
  );
  /* eslint-enable @angular-eslint/no-input-rename */

  private readonly core = inject(UiCore);
  private readonly scope = inject(UiScope, { optional: true });
  private readonly groupDisabled = inject(GROUP_DISABLED, { optional: true });

  protected readonly locale = computed(
    () => (this.scope?.settings() ?? this.core.settings()).locale,
  );
  protected readonly isDisabled = computed(() => this.disabled() || !!this.groupDisabled?.());
  protected readonly semanticColor = computed(
    () => this.color() ?? (this.variant() === 'secondary' ? 'secondary' : 'primary'),
  );
  protected readonly loadingMessage = computed(
    () => this.scope?.translate('state.loading') ?? this.core.translate('state.loading'),
  );

  protected guardActivation(event: MouseEvent): void {
    if (this.loading() || this.isDisabled()) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }
}
