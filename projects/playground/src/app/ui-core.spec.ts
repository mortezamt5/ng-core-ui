import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { provideUiCore, UiCore, UiScope } from '../../../components/src/public-api';

@Component({
  imports: [UiScope],
  template: `
    <main uiScope #root="uiScope">
      <p>{{ root.translate('state.empty') }}</p>
      <section [uiScope]="{ appearance: 'raised', direction: 'rtl' }" #nested="uiScope">
        {{ nested.translate('action.close') }}
      </section>
    </main>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class ScopedPreview {}

describe('UI core', () => {
  it('uses deterministic defaults without configuration', () => {
    const core = TestBed.inject(UiCore);
    expect(core.settings()).toEqual({
      locale: 'en-US',
      direction: 'ltr',
      theme: 'blue',
      appearance: 'flat',
      mode: 'light',
      density: 'comfortable',
    });
    expect(core.toast()).toEqual({ maxVisible: 3, defaultDuration: 5000 });
    expect(core.translate('state.empty')).toBe('No results.');
  });

  it('applies root settings and scoped overrides independently at runtime', async () => {
    TestBed.configureTestingModule({
      providers: [provideUiCore({ locale: 'fa-ir', mode: 'dark', theme: 'emerald' })],
    });
    const core = TestBed.inject(UiCore);
    const fixture = TestBed.createComponent(ScopedPreview);
    await fixture.whenStable();
    const host: HTMLElement = fixture.nativeElement;
    const main = host.querySelector('main')!;
    const nested = host.querySelector('section')!;

    expect(main.lang).toBe('fa-IR');
    expect(main.dir).toBe('ltr');
    expect(main.dataset['uiColorTheme']).toBe('emerald');
    expect(main.dataset['uiTheme']).toBe('dark');
    expect(nested.dir).toBe('rtl');
    expect(nested.dataset['uiAppearance']).toBe('raised');
    expect(nested.textContent).toContain('بستن');

    core.configure({ locale: 'en-US', theme: 'orange', appearance: 'glass', density: 'compact' });
    await fixture.whenStable();

    expect(main.lang).toBe('en-US');
    expect(main.dir).toBe('ltr');
    expect(main.dataset['uiAppearance']).toBe('glass');
    expect(nested.dir).toBe('rtl');
    expect(nested.dataset['uiAppearance']).toBe('raised');
    expect(nested.dataset['uiColorTheme']).toBe('orange');
    expect(nested.dataset['uiDensity']).toBe('compact');
    expect(nested.textContent).toContain('Close');
  });

  it('resolves exact locale and language overrides before built-in fallback', () => {
    TestBed.configureTestingModule({
      providers: [
        provideUiCore({
          locale: 'fr-CA',
          translations: {
            'fr-ca': { 'action.close': 'Fermer' },
            fr: { 'action.cancel': 'Annuler' },
            'en-US': { 'action.confirm': 'OK' },
            'fa-IR': { 'state.loading': 'لطفاً صبر کنید…' },
          },
        }),
      ],
    });
    const core = TestBed.inject(UiCore);
    expect(core.translate('action.close')).toBe('Fermer');
    expect(core.translate('action.cancel')).toBe('Annuler');
    expect(core.translate('action.confirm')).toBe('OK');
    expect(core.translate('state.empty')).toBe('No results.');
    expect(core.translate('state.loading', 'fa-AF')).toBe('لطفاً صبر کنید…');
    expect(core.translate('action.close', 'fa-AF')).toBe('بستن');
  });

  it('merges toast settings and rejects invalid updates atomically', () => {
    TestBed.configureTestingModule({
      providers: [provideUiCore({ toast: { maxVisible: 2 } })],
    });
    const core = TestBed.inject(UiCore);
    core.configure({ toast: { defaultDuration: 0 } });
    expect(core.toast()).toEqual({ maxVisible: 2, defaultDuration: 0 });

    expect(() => core.configure({ direction: 'rtl', toast: { maxVisible: 0 } })).toThrow(
      RangeError,
    );
    expect(() => core.configure({ toast: { defaultDuration: -1 } })).toThrow(RangeError);
    expect(core.settings().direction).toBe('ltr');
    expect(core.toast()).toEqual({ maxVisible: 2, defaultDuration: 0 });
  });
});
