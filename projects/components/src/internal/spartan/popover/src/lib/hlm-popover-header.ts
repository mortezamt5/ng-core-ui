import { Directive } from '@angular/core';

@Directive({
  selector: '[hlmPopoverHeader],hlm-popover-header',
  exportAs: 'hlmPopoverHeader',
  host: { 'data-slot': 'popover-header', class: 'ui-popover-header' },
})
export class HlmPopoverHeader {}
