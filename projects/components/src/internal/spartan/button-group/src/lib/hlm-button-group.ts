import { Directive, input } from '@angular/core';

@Directive({
  selector: '[hlmButtonGroup]',
  host: {
    class: 'ui-button-group-layout',
    'data-slot': 'button-group',
    role: 'group',
    '[attr.data-orientation]': 'orientation()',
    '(keydown)': 'moveFocus($event)',
  },
})
export class HlmButtonGroup {
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');

  protected moveFocus(event: KeyboardEvent): void {
    if (
      event.defaultPrevented ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey
    ) {
      return;
    }

    const group = event.currentTarget as HTMLElement;
    const vertical = this.orientation() === 'vertical';
    const previousKey = vertical ? 'ArrowUp' : 'ArrowLeft';
    const nextKey = vertical ? 'ArrowDown' : 'ArrowRight';
    if (![previousKey, nextKey, 'Home', 'End'].includes(event.key)) return;

    const buttons = Array.from(
      group.querySelectorAll<HTMLButtonElement>(
        ':scope > :is(ui-button, ui-button-toggle) > button:enabled:not([aria-disabled="true"])',
      ),
    );
    const index = buttons.findIndex((button) => button === event.target);
    if (index === -1) return;

    let target: HTMLButtonElement;
    if (event.key === 'Home') {
      target = buttons[0];
    } else if (event.key === 'End') {
      target = buttons[buttons.length - 1];
    } else {
      const direction = group.ownerDocument.defaultView?.getComputedStyle(group).direction;
      const increment = !vertical && direction === 'rtl' ? -1 : 1;
      const offset = event.key === nextKey ? increment : -increment;
      target = buttons[(index + offset + buttons.length) % buttons.length];
    }
    event.preventDefault();
    target.focus();
  }
}
