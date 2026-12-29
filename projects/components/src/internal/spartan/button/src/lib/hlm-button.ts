import { Directive } from '@angular/core';
import { BrnButton } from '@spartan-ng/brain/button';

@Directive({
  selector: 'button[hlmBtn]',
  hostDirectives: [{ directive: BrnButton, inputs: ['disabled'] }],
  host: { class: 'ui-button-control', 'data-slot': 'button' },
})
export class HlmButton {}
