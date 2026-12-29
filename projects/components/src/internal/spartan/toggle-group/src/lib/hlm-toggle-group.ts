import { Directive } from '@angular/core';
import { BrnToggleGroup } from '@spartan-ng/brain/toggle-group';

@Directive({
  selector: '[hlmToggleGroup]',
  hostDirectives: [
    {
      directive: BrnToggleGroup,
      inputs: ['type', 'value', 'nullable', 'disabled'],
      outputs: ['valueChange'],
    },
  ],
})
export class HlmToggleGroup {}
