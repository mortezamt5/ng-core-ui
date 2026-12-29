import { computed, inject, InjectionToken, Injector, type Signal, type Type } from '@angular/core';

export const GROUP_DISABLED = new InjectionToken<Signal<boolean>>('NG Core UI group disabled');

export function provideGroupDisabled(group: Type<{ readonly disabled: Signal<boolean> }>) {
  return {
    provide: GROUP_DISABLED,
    useFactory: () => {
      const injector = inject(Injector);
      const parent = inject(GROUP_DISABLED, { optional: true, skipSelf: true });
      return computed(() => injector.get(group).disabled() || !!parent?.());
    },
  };
}
