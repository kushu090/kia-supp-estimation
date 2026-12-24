import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { basicAuthInterceptor } from './basic-auth.interceptor';
import { routes } from './app.routes';
import { withHashLocation } from '@angular/router';
import {withDebugTracing} from '@angular/router';


import { apiHistoryInterceptor } from
  './interceptors/api-history.interceptor';
export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes), provideHttpClient(withInterceptors([basicAuthInterceptor]))],
};

providers: [
  provideRouter(routes, withDebugTracing()),
  provideHttpClient(withInterceptors([basicAuthInterceptor])),
]