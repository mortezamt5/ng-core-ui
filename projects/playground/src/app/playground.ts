import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './playground.html',
})
export class Playground {
  protected readonly rtl = signal(false);
  protected readonly direction = computed(() => (this.rtl() ? 'rtl' : 'ltr'));

  protected toggleDirection(): void {
    this.rtl.update((rtl) => !rtl);
  }
}
