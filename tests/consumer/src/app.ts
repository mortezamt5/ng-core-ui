import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { provideUiCore, UiCore, UiScope } from '@ng-core-ui/components';

export const consumerUi = provideUiCore({
  theme: 'emerald',
  appearance: 'material',
  locale: 'fa-IR',
  translations: { 'fa-IR': { 'state.empty': 'فهرست خالی است.' } },
});

@Component({
  selector: 'app-root',
  imports: [UiScope],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>NG Core UI packed consumer</h1>
    <p>Unscoped consumer content</p>
    <main uiScope #scope="uiScope">
      <p class="brand-sample">{{ scope.translate('state.empty') }}</p>
      <button
        type="button"
        (click)="
          core.configure({ locale: 'en-US', direction: 'rtl', mode: 'dark', appearance: 'glass' })
        "
      >
        Activate
      </button>
    </main>
  `,
})
export class App {
  protected readonly core = inject(UiCore);
}
