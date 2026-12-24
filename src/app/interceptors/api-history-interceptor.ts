import { HttpInterceptorFn } from '@angular/common/http';

export const apiHistoryInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req);
};
