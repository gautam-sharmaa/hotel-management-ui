import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { provideToastr } from '@iqx-limited/ngx-toastr';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
  provideToastr({
  timeOut: 4000,
  positionClass: 'toast-top-center',
  preventDuplicates: true,
  progressBar: true,
  closeButton: true,
})
  ]
};
