import { Component, signal } from '@angular/core';
import '@ng-core-ui/components';

@Component({
  selector: 'app-root',
  template: `
    <main>
      <h1>NG Core UI packed consumer</h1>
      <button type="button" (click)="activate()">Activate</button>
      <p>{{ activated() ? 'Activated' : 'Ready' }}</p>
    </main>
  `,
})
export class App {
  protected readonly activated = signal(false);

  protected activate(): void {
    this.activated.set(true);
  }
}
