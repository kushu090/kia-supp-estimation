import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';
import { SuppEstimationRequest } from './claim.model';

@Injectable({ providedIn: 'root' })
export class SuppEstimationService {
  private http = inject(HttpClient);

  /** POST the payload; response read as text so non-JSON replies don't break. */
  submit(payload: SuppEstimationRequest): Observable<HttpResponse<string>> {
    return this.http.post(environment.apiUrl, payload, {
      observe: 'response',
      responseType: 'text',
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
