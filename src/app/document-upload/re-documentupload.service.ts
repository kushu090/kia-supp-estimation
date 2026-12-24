import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Payload } from './re-documentupload.model';

@Injectable({ providedIn: 'root' })
export class ReDocumentUploadService {
  private http = inject(HttpClient);

  submit(payload: Payload): Observable<HttpResponse<string>> {
    return this.http.post(environment.reUploadDocumentsApiUrl, payload, {
      observe: 'response',
      responseType: 'text',
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
