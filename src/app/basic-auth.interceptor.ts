import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../environments/environment';

export const basicAuthInterceptor: HttpInterceptorFn = (req, next) => {
  // Applies to every call under /oem-claims-uat
  if (!req.url.startsWith('/oem-claims-uat')) return next(req);
  const token = btoa(`${environment.username}:${environment.password}`);
  return next(req.clone({ setHeaders: { Authorization: `Basic ${token}` } }));
};