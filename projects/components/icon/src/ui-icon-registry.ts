import {
  inject,
  InjectionToken,
  makeEnvironmentProviders,
  type EnvironmentProviders,
} from '@angular/core';

type UiIconNode =
  | [element: string, attributes: Record<string, unknown>]
  | [element: string, attributes: Record<string, unknown>, children: UiIconNode[]];

export interface UiIconDefinition {
  readonly name: string;
  readonly node: UiIconNode[];
  readonly aliases?: string[];
}

const LOCAL_ICONS = new InjectionToken<readonly (readonly UiIconDefinition[])[]>(
  'NG Core UI local icons',
);
export const UI_ICONS = new InjectionToken<ReadonlyMap<string, UiIconDefinition>>(
  'NG Core UI icons',
);

export function provideUiIcons(...icons: readonly UiIconDefinition[]): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: LOCAL_ICONS, multi: true, useValue: icons },
    { provide: UI_ICONS, useFactory: mergeIcons },
  ]);
}

function mergeIcons(): ReadonlyMap<string, UiIconDefinition> {
  const parent = inject(UI_ICONS, { skipSelf: true, optional: true });
  const registry = new Map(parent);
  for (const definitions of inject(LOCAL_ICONS, { self: true })) {
    for (const icon of definitions) {
      registry.set(icon.name.toLowerCase(), icon);
      for (const alias of icon.aliases ?? []) registry.set(alias.toLowerCase(), icon);
    }
  }
  return registry;
}
