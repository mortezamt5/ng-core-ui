import { bootstrapApplication, provideClientHydration } from '@angular/platform-browser';
import { App, consumerUi } from './app';

bootstrapApplication(App, { providers: [provideClientHydration(), consumerUi] }).catch(
  (error: unknown) => console.error(error),
);
