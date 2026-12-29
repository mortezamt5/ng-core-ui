import { BidiModule } from '@angular/cdk/bidi';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import {
  UiCore,
  UiScope,
  type UiAppearance,
  type UiDensity,
  type UiTheme,
} from '../../../components/src/public-api';
import { HlmPopoverImports } from '@ng-core-ui-internal/helm/popover';
import {
  UiButton,
  UiButtonGroup,
  UiButtonToggle,
  UiButtonToggleGroup,
  type UiButtonToggleSelection,
} from '@ng-core-ui/components/button';
import { UiIcon } from '@ng-core-ui/components/icon';

@Component({
  selector: 'app-root',
  imports: [
    BidiModule,
    UiScope,
    UiButton,
    UiButtonGroup,
    UiButtonToggle,
    UiButtonToggleGroup,
    UiIcon,
    ...HlmPopoverImports,
  ],
  templateUrl: './playground.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Playground {
  protected readonly core = inject(UiCore);
  protected readonly popover = signal<'closed' | 'open'>('closed');
  protected readonly loading = signal(false);
  protected readonly view = signal<UiButtonToggleSelection>('list');
  protected readonly filters = signal<UiButtonToggleSelection>(['active']);
  protected readonly themes: readonly { label: string; value: UiTheme }[] = [
    { label: 'Blue', value: 'blue' },
    { label: 'Emerald', value: 'emerald' },
    { label: 'Violet', value: 'violet' },
    { label: 'Orange', value: 'orange' },
    { label: 'Slate', value: 'slate' },
    {
      label: 'Custom',
      value: {
        base: 'slate',
        light: { '--ui-primary': '#861e50' },
        dark: { '--ui-primary': '#f5adde', '--ui-primary-foreground': '#43051e' },
      },
    },
  ];
  protected readonly appearances: readonly UiAppearance[] = [
    'flat',
    'material',
    'raised',
    'glass',
    'minimal',
  ];
  protected readonly densities: readonly UiDensity[] = ['compact', 'comfortable', 'spacious'];
}
