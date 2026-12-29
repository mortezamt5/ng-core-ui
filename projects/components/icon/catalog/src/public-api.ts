import type { EnvironmentProviders } from '@angular/core';
import { icons, isLucideIconComponent } from '@lucide/angular';
import { provideUiIcons } from '@ng-core-ui/components/icon';

/** Makes the complete pinned Lucide catalog available to runtime string lookups. */
export function provideUiIconCatalog(): EnvironmentProviders {
  const definitions = new Map(
    Object.values(icons)
      .filter(isLucideIconComponent)
      .map(({ icon }) => [icon.name, icon]),
  );
  return provideUiIcons(...definitions.values());
}
