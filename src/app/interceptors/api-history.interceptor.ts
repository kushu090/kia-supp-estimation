import { inject } from '@angular/core';

import {
  HttpInterceptorFn,
  HttpResponse,
  HttpErrorResponse
} from '@angular/common/http';

import { tap } from 'rxjs';

import { ApiHistoryService } from
  '../services/api-history.service';

function identifyOem(url: string): string {

  const value = url.toLowerCase();

  if (value.includes('toyota')) return 'TOYOTA';
  if (value.includes('lexus')) return 'LEXUS';
  if (value.includes('tata')) return 'TATA';
  if (value.includes('mahindra')) return 'MAHINDRA';
  if (value.includes('reclaim')) return 'RE';
  if (value.includes('kia')) return 'KIA';

  if (value.includes('surveyor-appointment')) return 'KIA';

  return 'OTHER';
}

function identifyApi(url: string): string {

  const value = url.toLowerCase();

  if (value.includes('surveyor')) return 'Surveyor Appointment';
  if (value.includes('suppestimation')) return 'Supplementary Estimate';
  if (value.includes('advancepayment')) return 'Advance Payment';
  if (value.includes('physicalinvoice')) return 'Physical Invoice';
  if (value.includes('finalinspection')) return 'Final Inspection';
  if (value.includes('uploaddocuments')) return 'Document Upload';
  if (value.includes('claimintimation')) return 'Claim Intimation';

  return 'Other API';
}

export const apiHistoryInterceptor: HttpInterceptorFn = (req, next) => {

  const history = inject(ApiHistoryService);

  // Do not log authentication requests.
  if (req.url.toLowerCase().includes('/auth/')) {
    return next(req);
  }

  const startTime = performance.now();

  // Log metadata only. Do not store raw payloads.
  const requestMetadata = {
    bodyPresent: req.body !== null,
    contentType: req.headers.get('Content-Type')
  };

  const saveRecord = (
    httpStatus: number,
    response: unknown,
    status: 'Success' | 'Failed'
  ) => {

    history.addRecord({
      oem: identifyOem(req.url),
      apiName: identifyApi(req.url),
      claimNo: '',
      url: req.url,
      method: req.method,
      request: requestMetadata,
      response,
      httpStatus,
      durationMs: Math.round(performance.now() - startTime),
      status
    });
  };

  return next(req).pipe(

    tap({

      next: (event) => {

        if (event instanceof HttpResponse) {

          saveRecord(
            event.status,
            { responseReceived: true },
            'Success'
          );
        }
      },

      error: (error: HttpErrorResponse) => {

        saveRecord(
          error.status,
          { message: error.message },
          'Failed'
        );
      }

    })

  );
};