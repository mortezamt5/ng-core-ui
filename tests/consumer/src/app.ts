import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { provideUiCore, UiCore, UiScope } from '@ng-core-ui/components';
import {
  UiButton,
  UiButtonToggle,
  UiButtonToggleGroup,
  type UiButtonToggleSelection,
} from '@ng-core-ui/components/button';
import { UiIcon } from '@ng-core-ui/components/icon';

export const consumerUi = provideUiCore({
  theme: 'emerald',
  appearance: 'material',
  locale: 'fa-IR',
  translations: { 'fa-IR': { 'state.empty': 'فهرست خالی است.' } },
});

@Component({
  selector: 'app-root',
  imports: [UiScope, UiButton, UiButtonToggle, UiButtonToggleGroup, UiIcon],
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
      <form (submit)="submit($event)">
        <input aria-label="Draft" value="Original" />
        <ui-button
          type="submit"
          name="action"
          value="save"
          icon="circle-check"
          [loading]="saving()"
        >
          Save draft
        </ui-button>
        <ui-button type="reset" variant="outline">Reset draft</ui-button>
        <ui-button disabled>Unavailable</ui-button>
      </form>
      <ui-button-toggle-group aria-label="View" [(value)]="view">
        <ui-button-toggle value="list">List</ui-button-toggle>
        <ui-button-toggle value="grid">Grid</ui-button-toggle>
      </ui-button-toggle-group>
      <ui-icon name="arrow-left" label="Back" mirrorInRtl />
      <output>{{ submissions() }}</output>
    </main>
  `,
})
export class App {
  protected readonly core = inject(UiCore);
  protected readonly saving = signal(false);
  protected readonly view = signal<UiButtonToggleSelection>('list');
  protected readonly submissions = signal('');

  protected submit(event: SubmitEvent): void {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const data = new FormData(form, event.submitter);
    this.submissions.update((previous) => previous + String(data.get('action')));
    this.saving.set(true);
  }
}
