import { bootstrapApplication } from '@angular/platform-browser';
import { Playground } from './app/playground';

bootstrapApplication(Playground).catch((error: unknown) => console.error(error));
