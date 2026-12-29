import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { UiScope } from '@ng-core-ui/components';
import {
  UiButton,
  UiButtonGroup,
  UiButtonToggle,
  UiButtonToggleGroup,
  type UiButtonSize,
  type UiButtonToggleMode,
  type UiButtonToggleSelection,
  type UiButtonVariant,
} from '@ng-core-ui/components/button';
import { describe, expect, it, vi } from 'vitest';

@Component({
  imports: [UiScope, UiButton, UiButtonGroup, UiButtonToggle, UiButtonToggleGroup],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [uiScope]="{ locale: 'fa-IR', direction: 'rtl' }">
      <ui-button
        [loading]="loading()"
        [disabled]="disabled()"
        fullWidth
        type="submit"
        icon="circle-check"
        aria-label="Save changes"
        aria-describedby="hint"
        (click)="activate()"
      >
        <span uiButtonPrefix>Prefix</span>
        Save
        <span uiButtonSuffix>Suffix</span>
      </ui-button>
      <p id="hint">Changes are permanent.</p>
    </div>
    <ui-button-group aria-label="Actions" [disabled]="disabled()">
      <ui-button>First</ui-button>
      <ui-button-toggle [(pressed)]="pinned" aria-label="Pin">Pin</ui-button-toggle>
    </ui-button-group>
    <ui-button-toggle-group
      aria-label="Views"
      [mode]="mode()"
      [allowEmpty]="allowEmpty()"
      [disabled]="disabled()"
      [(value)]="selection"
      (valueChange)="change($event)"
    >
      <ui-button-toggle value="list">List</ui-button-toggle>
      <ui-button-toggle [value]="0">Grid</ui-button-toggle>
      <ui-button-toggle value="map" disabled>Map</ui-button-toggle>
      <ui-button-toggle>Missing value</ui-button-toggle>
    </ui-button-toggle-group>
  `,
})
class ButtonFixture {
  readonly loading = signal(false);
  readonly disabled = signal(false);
  readonly pinned = signal(false);
  readonly mode = signal<UiButtonToggleMode>('single');
  readonly allowEmpty = signal(true);
  readonly selection = signal<UiButtonToggleSelection>('list');
  readonly change = vi.fn<(value: UiButtonToggleSelection) => void>();
  readonly activate = vi.fn();
}

describe('UiButton', () => {
  it('applies each variant and size to a native button', async () => {
    const fixture = TestBed.createComponent(UiButton);
    const host: HTMLElement = fixture.nativeElement;
    await fixture.whenStable();
    const button = host.querySelector('button')!;
    expect(button.type).toBe('button');
    const variants: readonly UiButtonVariant[] = [
      'solid',
      'outline',
      'ghost',
      'secondary',
      'flat',
      'raised',
      'icon-only',
    ];
    const sizes: readonly UiButtonSize[] = ['sm', 'md', 'lg'];
    for (const variant of variants) {
      fixture.componentRef.setInput('variant', variant);
      for (const size of sizes) {
        fixture.componentRef.setInput('size', size);
        await fixture.whenStable();
        expect(button.dataset['variant']).toBe(variant);
        expect(button.dataset['size']).toBe(size);
        expect(button.dataset['color']).toBe(variant === 'secondary' ? 'secondary' : 'primary');
      }
    }

    fixture.componentRef.setInput('color', 'danger');
    fixture.componentRef.setInput('type', 'reset');
    await fixture.whenStable();
    expect(button.dataset['color']).toBe('danger');
    expect(button.type).toBe('reset');
  });

  it('projects slots, names the native control, and guards activation while loading or disabled', async () => {
    const fixture = TestBed.createComponent(ButtonFixture);
    const host: HTMLElement = fixture.nativeElement;
    const state = fixture.componentInstance;
    await fixture.whenStable();
    const button = host.querySelector('ui-button button') as HTMLButtonElement;
    const status = host.querySelector('[role=status]')!;
    expect(button.type).toBe('submit');
    expect(button.getAttribute('aria-label')).toBe('Save changes');
    expect(button.getAttribute('aria-describedby')).toBe('hint');
    expect(button.parentElement?.classList.contains('ui-button-full-width')).toBe(true);
    expect(button.textContent?.trim().replace(/\s+/g, ' ')).toBe('Prefix Save Suffix');
    expect(button.querySelector('svg.lucide-circle-check')).toBeTruthy();

    button.click();
    expect(state.activate).toHaveBeenCalledTimes(1);
    state.loading.set(true);
    await fixture.whenStable();
    expect(button.getAttribute('aria-busy')).toBe('true');
    expect(button.getAttribute('aria-disabled')).toBe('true');
    expect(status.textContent).toBe('در حال بارگذاری…');
    expect(status.getAttribute('lang')).toBe('fa-IR');
    expect(button.querySelector('svg.lucide-loader-circle')).toBeTruthy();
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    expect(button.dispatchEvent(click)).toBe(false);
    expect(state.activate).toHaveBeenCalledTimes(1);

    state.loading.set(false);
    await fixture.whenStable();
    button.click();
    expect(status.textContent).toBe('');
    expect(state.activate).toHaveBeenCalledTimes(2);
    state.disabled.set(true);
    await fixture.whenStable();
    expect(button.disabled).toBe(true);
    button.click();
    expect(state.activate).toHaveBeenCalledTimes(2);
  });
});

describe('UiButtonToggle and groups', () => {
  it('updates standalone pressed state and propagates group disabled', async () => {
    const fixture = TestBed.createComponent(ButtonFixture);
    const host: HTMLElement = fixture.nativeElement;
    const state = fixture.componentInstance;
    await fixture.whenStable();
    const group = host.querySelector('ui-button-group [role=group]')!;
    const [action, toggle] = group.querySelectorAll('button');
    expect(toggle.type).toBe('button');
    expect(toggle.getAttribute('aria-label')).toBe('Pin');
    expect(toggle.getAttribute('aria-pressed')).toBe('false');
    toggle.click();
    await fixture.whenStable();
    expect(state.pinned()).toBe(true);
    expect(toggle.getAttribute('aria-pressed')).toBe('true');

    state.disabled.set(true);
    await fixture.whenStable();
    expect(group.getAttribute('aria-disabled')).toBe('true');
    expect(action.disabled).toBe(true);
    expect(toggle.disabled).toBe(true);
    toggle.click();
    expect(state.pinned()).toBe(true);
  });

  it('selects one value and respects allowEmpty and disabled items', async () => {
    const fixture = TestBed.createComponent(ButtonFixture);
    const host: HTMLElement = fixture.nativeElement;
    const state = fixture.componentInstance;
    await fixture.whenStable();
    const [list, grid, map, missing] = Array.from(
      host.querySelectorAll('ui-button-toggle-group button'),
    ) as HTMLButtonElement[];
    expect(list.getAttribute('aria-pressed')).toBe('true');
    expect(grid.getAttribute('aria-pressed')).toBe('false');
    expect(map.disabled).toBe(true);
    expect(missing.disabled).toBe(true);
    map.click();
    expect(state.change).not.toHaveBeenCalled();

    state.allowEmpty.set(false);
    await fixture.whenStable();
    list.click();
    expect(state.change).not.toHaveBeenCalled();
    grid.click();
    await fixture.whenStable();
    expect(state.change).toHaveBeenLastCalledWith(0);
    expect(list.getAttribute('aria-pressed')).toBe('false');
    expect(grid.getAttribute('aria-pressed')).toBe('true');
    state.allowEmpty.set(true);
    await fixture.whenStable();
    grid.click();
    await fixture.whenStable();
    expect(state.selection()).toBeNull();
    expect(grid.getAttribute('aria-pressed')).toBe('false');
  });

  it('selects several values and respects the current group state', async () => {
    const fixture = TestBed.createComponent(ButtonFixture);
    const host: HTMLElement = fixture.nativeElement;
    const state = fixture.componentInstance;
    state.mode.set('multiple');
    state.selection.set(['list']);
    await fixture.whenStable();
    const [list, grid, map] = Array.from(
      host.querySelectorAll('ui-button-toggle-group button'),
    ) as HTMLButtonElement[];
    grid.click();
    await fixture.whenStable();
    expect(state.selection()).toEqual(['list', 0]);
    list.click();
    await fixture.whenStable();
    expect(state.selection()).toEqual([0]);
    expect(list.getAttribute('aria-pressed')).toBe('false');
    expect(grid.getAttribute('aria-pressed')).toBe('true');
    state.disabled.set(true);
    await fixture.whenStable();
    expect(list.disabled && grid.disabled && map.disabled).toBe(true);
    grid.click();
    expect(state.change).toHaveBeenCalledTimes(2);
  });
});
