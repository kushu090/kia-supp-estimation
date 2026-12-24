import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class LexusClaimIntimationService {
  private http = inject(HttpClient);

  submit(payload: Record<string, string>): Observable<HttpResponse<string>> {
    return this.http.post(environment.lexusClaimIntimationApiUrl, payload, {
      observe: 'response',
      responseType: 'text',
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
