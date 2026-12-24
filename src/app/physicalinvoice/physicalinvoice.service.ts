import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface PhysicalInvoiceRequest {
  InsClaimNo: string;
  InsPolicyNo: string;
  VISoFClaimNo: string;
  EstimateNo: string;
  PhysicalInvoiceDate: string;
  CourierAgencyName: string;
}

@Injectable({ providedIn: 'root' })
export class PhysicalInvoiceService {
  private http = inject(HttpClient);

  submit(payload: PhysicalInvoiceRequest): Observable<HttpResponse<string>> {
    return this.http.post(environment.physicalInvoiceApiUrl, payload, {
      observe: 'response',
      responseType: 'text',
      headers: { 'Content-Type': 'application/json' },
    });
  }
}