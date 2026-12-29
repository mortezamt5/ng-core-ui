import {
  Injectable,
  InjectionToken,
  computed,
  inject,
  makeEnvironmentProviders,
  signal,
  type EnvironmentProviders,
} from '@angular/core';
import {
  canonicalLocale,
  createTranslator,
  type UiMessageKey,
  type UiTranslations,
} from './ui-messages';
import type { UiScopeOptions, UiSettings, UiToastConfig } from './ui-settings';

export interface UiCoreUpdate extends UiScopeOptions {
  readonly toast?: Partial<UiToastConfig>;
}

export interface UiCoreConfig extends UiCoreUpdate {
  readonly translations?: UiTranslations;
}

const defaults: UiSettings = {
  locale: 'en-US',
  direction: 'ltr',
  theme: 'blue',
  appearance: 'flat',
  mode: 'light',
  density: 'comfortable',
};
const toastDefaults: UiToastConfig = { maxVisible: 3, defaultDuration: 5000 };
const UI_CORE_CONFIG = new InjectionToken<UiCoreConfig>('NG Core UI configuration');

export function mergeUiSettings(base: UiSettings, override: UiScopeOptions): UiSettings {
  return {
    locale: override.locale === undefined ? base.locale : canonicalLocale(override.locale),
    direction: override.direction ?? base.direction,
    theme: override.theme ?? base.theme,
    appearance: override.appearance ?? base.appearance,
    mode: override.mode ?? base.mode,
    density: override.density ?? base.density,
  };
}

function resolveToast(base: UiToastConfig, override?: Partial<UiToastConfig>): UiToastConfig {
  const maxVisible = override?.maxVisible ?? base.maxVisible;
  const defaultDuration = override?.defaultDuration ?? base.defaultDuration;
  if (!Number.isSafeInteger(maxVisible) || maxVisible < 1) {
    throw new RangeError('Toast maxVisible must be a positive integer.');
  }
  if (!Number.isSafeInteger(defaultDuration) || defaultDuration < 0) {
    throw new RangeError('Toast defaultDuration must be a nonnegative integer in milliseconds.');
  }
  return { maxVisible, defaultDuration };
}

export function provideUiCore(config: UiCoreConfig = {}): EnvironmentProviders {
  return makeEnvironmentProviders([{ provide: UI_CORE_CONFIG, useValue: config }, UiCore]);
}

@Injectable({ providedIn: 'root' })
export class UiCore {
  private readonly config = inject(UI_CORE_CONFIG, { optional: true }) ?? {};

  private readonly lookup = createTranslator(this.config.translations);
  private readonly state = signal({
    settings: mergeUiSettings(defaults, this.config),
    toast: resolveToast(toastDefaults, this.config.toast),
  });

  readonly settings = computed(() => this.state().settings);
  readonly toast = computed(() => this.state().toast);

  configure(update: UiCoreUpdate): void {
    this.state.update(({ settings, toast }) => ({
      settings: mergeUiSettings(settings, update),
      toast: update.toast ? resolveToast(toast, update.toast) : toast,
    }));
  }

  translate(key: UiMessageKey, locale?: string): string {
    return this.lookup(
      key,
      locale === undefined ? this.settings().locale : canonicalLocale(locale),
    );
  }
}
