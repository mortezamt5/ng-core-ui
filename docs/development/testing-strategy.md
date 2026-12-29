# Testing strategy

Angular CLI’s `@angular/build:unit-test` works with the pinned Vitest and jsdom and initializes Angular TestBed. The playground harness is a CDK `ComponentHarness` exercised through `TestbedHarnessEnvironment`. Reuse typed harnesses for stable consumer interactions when component tests need them. Add a library test target as the first component ships.

Use Vitest for behavior, values, forms and state. Run `pnpm test`, `pnpm test:watch`, or `pnpm test:coverage`. The playground floor is 85% for statements, functions and lines and 80% for branches. Give critical logic focused tests for every supported branch and raise coverage thresholds for its suite as it is introduced.

Playwright covers browser layout, focus, keyboard, RTL and hydration. The playground route runs axe-core after switching direction with a keyboard. For overlays and grid behavior, add layout-sensitive checks in Chromium, Firefox and WebKit. Include manual keyboard and screen-reader review for new interactive patterns.

`pnpm package:smoke` installs the APF tarball into a separate Angular project with strict peer validation, compiles the consumer stylesheet import and checks prerender output. Append `--browser` to verify hydration and zoneless interaction.
