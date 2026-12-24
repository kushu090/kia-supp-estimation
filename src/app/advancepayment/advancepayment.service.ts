import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface AdvancePaymentRequest {
  PaymentReqDate: string;
  InsPolicyNo: string;
  InsClaimNo: string;
  AmountRequested: string;
  VISoFClaimNo: string;
  EstimateNo: string;
}

@Injectable({ providedIn: 'root' })
export class AdvancePaymentService {
  private http = inject(HttpClient);

  submit(payload: AdvancePaymentRequest): Observable<HttpResponse<string>> {
    return this.http.post(environment.paymentApiUrl, payload, {
      observe: 'response',
      responseType: 'text',
      headers: { 'Content-Type': 'application/json' },
    });
  }
}