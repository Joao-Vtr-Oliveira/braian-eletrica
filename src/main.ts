import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig).catch((error) => {
  document.getElementById('abertura')?.classList.add('abertura-falhou');
  console.error(error);
});
