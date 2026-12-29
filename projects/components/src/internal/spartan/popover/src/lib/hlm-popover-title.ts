import { Directive } from '@angular/core';

@Directive({
  selector: '[hlmPopoverTitle]',
  exportAs: 'hlmPopoverTitle',
  host: { 'data-slot': 'popover-title', class: 'ui-popover-title' },
})
export class HlmPopoverTitle {}
