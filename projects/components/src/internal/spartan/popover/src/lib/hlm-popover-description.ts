import { Directive } from '@angular/core';

@Directive({
  selector: '[hlmPopoverDescription]',
  exportAs: 'hlmPopoverDescription',
  host: { 'data-slot': 'popover-description', class: 'ui-popover-description' },
})
export class HlmPopoverDescription {}
