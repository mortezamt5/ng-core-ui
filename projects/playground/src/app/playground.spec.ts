import { ComponentHarness } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { Playground } from './playground';

class DirectionPreviewHarness extends ComponentHarness {
  static hostSelector = 'main';
  readonly toggle = this.locatorFor('button');
}

describe('Playground', () => {
  it('updates preview direction and pressed state after native clicks', async () => {
    const fixture = TestBed.createComponent(Playground);
    const loader = TestbedHarnessEnvironment.loader(fixture);
    const preview = await loader.getHarness(DirectionPreviewHarness);
    const main = await preview.host();
    const toggle = await preview.toggle();

    expect(await main.getAttribute('dir')).toBe('ltr');
    expect(await toggle.getAttribute('aria-pressed')).toBe('false');

    await toggle.click();
    expect(await main.getAttribute('dir')).toBe('rtl');
    expect(await toggle.getAttribute('aria-pressed')).toBe('true');

    await toggle.click();
    expect(await main.getAttribute('dir')).toBe('ltr');
  });
});
