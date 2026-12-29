import { TestBed } from '@angular/core/testing';
import { LucideShieldCheck } from '@lucide/angular';
import { provideUiIcons, UiIcon } from '@ng-core-ui/components/icon';
import { provideUiIconCatalog } from '@ng-core-ui/components/icon/catalog';
import { describe, expect, it } from 'vitest';

describe('UiIcon', () => {
  it('resolves dynamic Lucide names and forwards visual and accessibility inputs', async () => {
    const fixture = TestBed.createComponent(UiIcon);
    const host: HTMLElement = fixture.nativeElement;
    fixture.componentRef.setInput('name', 'circle-check');
    fixture.componentRef.setInput('label', 'Verified');
    fixture.componentRef.setInput('size', 32);
    fixture.componentRef.setInput('strokeWidth', 1.5);
    fixture.componentRef.setInput('color', 'rebeccapurple');
    await fixture.whenStable();
    const svg = host.querySelector('svg')!;
    expect(svg.querySelector('path')).toBeTruthy();
    expect(svg.getAttribute('width')).toBe('32');
    expect(svg.getAttribute('stroke-width')).toBe('1.5');
    expect(svg.getAttribute('stroke')).toBe('rebeccapurple');
    expect(host.getAttribute('role')).toBe('img');
    expect(host.getAttribute('aria-label')).toBe('Verified');
    expect(svg.getAttribute('aria-hidden')).toBe('true');

    fixture.componentRef.setInput('name', 'user-round');
    fixture.componentRef.setInput('decorative', true);
    await fixture.whenStable();
    expect(host.querySelector('svg.lucide-user-round')).toBeTruthy();
    expect(host.getAttribute('aria-hidden')).toBe('true');
    expect(host.hasAttribute('aria-label')).toBe(false);
  });

  it('renders a deterministic fallback and diagnostic for unknown names', async () => {
    const fixture = TestBed.createComponent(UiIcon);
    const host: HTMLElement = fixture.nativeElement;
    fixture.componentRef.setInput('name', '__proto__');
    await fixture.whenStable();
    expect(host.dataset['uiMissingIcon']).toBe('__proto__');
    expect(host.querySelector('svg.lucide-circle-question-mark')).toBeTruthy();
    fixture.componentRef.setInput('name', 'arrow-left');
    await fixture.whenStable();
    expect(host.hasAttribute('data-ui-missing-icon')).toBe(false);
  });

  it('uses individually selected feature glyphs', async () => {
    TestBed.configureTestingModule({ providers: [provideUiIcons(LucideShieldCheck.icon)] });
    const fixture = TestBed.createComponent(UiIcon);
    const host: HTMLElement = fixture.nativeElement;
    fixture.componentRef.setInput('name', 'shield-check');
    await fixture.whenStable();
    expect(host.querySelector('svg.lucide-shield-check')).toBeTruthy();
  });

  it('resolves the full pinned catalog through one opt-in provider', async () => {
    TestBed.configureTestingModule({ providers: [provideUiIconCatalog()] });
    const fixture = TestBed.createComponent(UiIcon);
    const host: HTMLElement = fixture.nativeElement;
    fixture.componentRef.setInput('name', 'zodiac-aquarius');
    await fixture.whenStable();
    expect(host.querySelector('svg.lucide-zodiac-aquarius')).toBeTruthy();
  });
});
