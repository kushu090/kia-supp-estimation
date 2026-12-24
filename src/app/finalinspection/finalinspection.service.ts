import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface FinalInspectionRequest {
  InsClaimNo: string;
  InsPolicyNo: string;
  VISoFClaimNo: string;
  EstimateNo: string;
  InspectionRequestDate: string;
  InspectionRequestTime: string;
}

@Injectable({ providedIn: 'root' })
export class FinalInspectionService {
  private http = inject(HttpClient);

  submit(payload: FinalInspectionRequest): Observable<HttpResponse<string>> {
    return this.http.post(environment.finalInspectionApiUrl, payload, {
      observe: 'response',
      responseType: 'text',
      headers: { 'Content-Type': 'application/json' },
    });
  }
}