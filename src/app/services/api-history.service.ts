import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject } from 'rxjs';

export interface ApiHistoryRecord {
  id: string;
  timestamp: string;
  oem: string;
  apiName: string;
  claimNo: string;
  url: string;
  method: string;
  request: unknown;
  response: unknown;
  httpStatus: number;
  durationMs: number;
  status: 'Success' | 'Failed';
}

@Injectable({
  providedIn: 'root'
})
export class ApiHistoryService {

  private readonly storageKey = 'oem_api_history';
  private readonly isBrowser: boolean;

  private historySubject =
    new BehaviorSubject<ApiHistoryRecord[]>([]);

  history$ = this.historySubject.asObservable();

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);

    if (this.isBrowser) {
      this.loadHistory();
    }
  }

  private loadHistory(): void {
    try {
      const stored = localStorage.getItem(this.storageKey);

      const records = stored ? JSON.parse(stored) : [];

      this.historySubject.next(
        Array.isArray(records) ? records : []
      );
    } catch {
      this.historySubject.next([]);
    }
  }

  addRecord(
    record: Omit<ApiHistoryRecord, 'id' | 'timestamp'>
  ): void {

    if (!this.isBrowser) {
      return;
    }

    const newRecord: ApiHistoryRecord = {
      ...record,
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString()
    };

    const updated = [
      newRecord,
      ...this.historySubject.value
    ].slice(0, 100);

    this.historySubject.next(updated);

    try {
      localStorage.setItem(
        this.storageKey,
        JSON.stringify(updated)
      );
    } catch (error) {
      console.warn('Unable to persist API history:', error);
    }
  }

  getHistory(): ApiHistoryRecord[] {
    return [...this.historySubject.value];
  }

  clearHistory(): void {
    this.historySubject.next([]);

    if (this.isBrowser) {
      localStorage.removeItem(this.storageKey);
    }
  }
}