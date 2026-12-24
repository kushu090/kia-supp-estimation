import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ClaimIntimationRequest } from './claimintimation.model';

@Injectable({ providedIn: 'root' })
export class ClaimIntimationService {
  private http = inject(HttpClient);

  submit(payload: ClaimIntimationRequest): Observable<HttpResponse<string>> {
    return this.http.post(environment.claimIntimationApiUrl, payload, {
      observe: 'response',
      responseType: 'text',
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
