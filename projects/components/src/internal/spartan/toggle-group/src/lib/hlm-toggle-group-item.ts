import { Directive, inject, InjectionToken } from '@angular/core';
import {
  BrnToggleGroup,
  BrnToggleGroupItem,
  provideBrnToggleGroup,
} from '@spartan-ng/brain/toggle-group';

type ToggleValue = string | number;

export const TOGGLE_GROUP = new InjectionToken<() => BrnToggleGroup<ToggleValue> | undefined>(
  'NG Core UI toggle group',
);

function projectedToggleGroup() {
  const resolve = inject(TOGGLE_GROUP, { optional: true });
  if (!resolve) return null;

  // The items belong to the consumer's declaration view. Resolve the group's
  // internal view query when Brain reads or changes selection.
  return {
    disabledState: () => resolve()?.disabledState() ?? false,
    isSelected: (value: ToggleValue) => resolve()?.isSelected(value) ?? false,
    select: (value: ToggleValue, source: BrnToggleGroupItem<ToggleValue>) =>
      resolve()?.select(value, source),
    deselect: (value: ToggleValue, source: BrnToggleGroupItem<ToggleValue>) =>
      resolve()?.deselect(value, source),
  };
}

@Directive({
  selector: 'button[hlmToggleGroupItem]',
  hostDirectives: [
    {
      directive: BrnToggleGroupItem,
      inputs: ['id', 'value', 'disabled', 'state', 'aria-label'],
      outputs: ['stateChange'],
    },
  ],
  providers: [
    { provide: provideBrnToggleGroup(BrnToggleGroup).provide, useFactory: projectedToggleGroup },
  ],
  host: { class: 'ui-button-control', 'data-slot': 'toggle-group-item' },
})
export class HlmToggleGroupItem {}
