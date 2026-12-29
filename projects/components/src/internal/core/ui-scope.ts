import { Directive, computed, inject, input, type Signal } from '@angular/core';
import { UiCore, mergeUiSettings } from './ui-core';
import type { UiMessageKey } from './ui-messages';
import type { UiPalette, UiScopeOptions, UiSettings } from './ui-settings';

@Directive({
  selector: '[uiScope]',
  exportAs: 'uiScope',
  host: {
    '[attr.lang]': 'settings().locale',
    '[attr.dir]': 'settings().direction',
    '[attr.data-ui-color-theme]': 'colorTheme()',
    '[attr.data-ui-appearance]': 'settings().appearance',
    '[attr.data-ui-theme]': 'settings().mode',
    '[attr.data-ui-density]': 'settings().density',
    '[style]': 'palette()',
  },
})
export class UiScope {
  private readonly core = inject(UiCore);
  private readonly parent = inject(UiScope, { skipSelf: true, optional: true });

  readonly overrides = input<UiScopeOptions | ''>('', { alias: 'uiScope' });
  readonly settings: Signal<UiSettings> = computed(() =>
    mergeUiSettings(this.parent?.settings() ?? this.core.settings(), this.overrides() || {}),
  );

  protected readonly colorTheme = computed(() => {
    const { theme } = this.settings();
    return typeof theme === 'string' ? theme : (theme.base ?? 'blue');
  });

  protected readonly palette: Signal<UiPalette | undefined> = computed(() => {
    const { theme, mode } = this.settings();
    return typeof theme === 'string' ? undefined : theme[mode];
  });

  translate(key: UiMessageKey): string {
    return this.core.translate(key, this.settings().locale);
  }
}
